import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DAY, MIN, RIGHT, WRONG, PARTIAL,
  newCard, review, nextQuestion, updateTopic, isLearning, mastery,
} from "./srs.js";

function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A card answered right on first sight and again when its learning step came due.
function graduated() {
  const c = review(newCard(), RIGHT, 0);
  return review(c, RIGHT, c.due);
}

const bank = (topic, n) => Array.from({ length: n }, (_, i) => ({ id: `${topic}-${i}`, topic }));
const emptyState = () => ({ cards: {}, topics: {} });

// Plays `count` questions; `answer(q)` returns the grade. Time advances 20 s per question.
function play(state, questions, count, answer, { rng = seeded(1), now = 0 } = {}) {
  const shown = [];
  for (let i = 0; i < count; i++) {
    const next = nextQuestion(state, questions, { recent: shown, now, rng });
    const q = next.question;
    const grade = answer(q);
    state.cards[q.id] = review(state.cards[q.id] ?? newCard(), grade, now);
    state.topics[q.topic] = updateTopic(state.topics[q.topic], grade);
    shown.push(q.id);
    now += 20_000;
  }
  return { shown, now };
}

test("a card needs two right answers in a row before it leaves learning", () => {
  let c = review(newCard(), RIGHT, 0);
  assert.ok(isLearning(c));
  c = review(c, RIGHT, c.due);
  assert.ok(!isLearning(c));
  assert.equal(c.due - c.last, DAY);
});

test("review intervals grow with each right answer and collapse on a wrong one", () => {
  let c = graduated();
  const first = c.interval;
  c = review(c, RIGHT, c.due);
  assert.ok(c.interval > first * 2);
  c = review(c, WRONG, c.due);
  assert.ok(isLearning(c));
  assert.equal(c.due - c.last, 1 * MIN);
});

test("a partial answer in review keeps the card out of learning but grows its interval less than a right one", () => {
  const card = graduated();
  const partial = review(card, PARTIAL, card.due);
  const right = review(card, RIGHT, card.due);
  assert.ok(!isLearning(partial));
  assert.ok(partial.interval < right.interval);
});

test("a right answer while practising ahead does not push the card further away", () => {
  const card = graduated(); // due in a day
  const early = review(card, RIGHT, 30 * MIN);
  assert.equal(early.interval, card.interval);
  assert.equal(early.due, card.due);
  const missed = review(card, WRONG, 30 * MIN);
  assert.ok(isLearning(missed), "an early miss must still count");
});

test("a partial answer while practising ahead keeps the due date but lowers the card's ease", () => {
  const card = graduated(); // due in a day
  const early = review(card, PARTIAL, 30 * MIN);
  assert.equal(early.due, card.due);
  assert.equal(early.interval, card.interval);
  assert.ok(early.ease < card.ease, "a shaky answer should slow the card's future growth");
});

test("several partial answers while practising ahead cost no more ease than one", () => {
  const card = graduated();
  const once = review(card, PARTIAL, 30 * MIN);
  const thrice = review(review(once, PARTIAL, 60 * MIN), PARTIAL, 90 * MIN);
  assert.equal(thrice.ease, once.ease);
  const nextDay = review(thrice, PARTIAL, card.due);
  const earlyAgain = review(nextDay, PARTIAL, nextDay.last + 30 * MIN);
  assert.ok(earlyAgain.ease < nextDay.ease, "after a scheduled review, an early partial counts again");
});

test("an answer before a learning step is due neither advances nor delays the step", () => {
  const card = review(newCard(), RIGHT, 0); // next step due in 10 min
  const early = review(card, RIGHT, 1 * MIN);
  assert.ok(isLearning(early), "two quick rights in a row must not graduate the card");
  assert.equal(early.due, card.due);
  assert.equal(review(card, PARTIAL, 1 * MIN).due, card.due, "an early partial must not push the step back");
});

test("a missed question comes back within a few questions", () => {
  const questions = bank("a", 30);
  const state = emptyState();
  const { shown } = play(state, questions, 40, (q) => (q.id === "a-0" ? WRONG : RIGHT));
  const firstMiss = shown.indexOf("a-0");
  const nextAsk = shown.indexOf("a-0", firstMiss + 1);
  assert.ok(nextAsk > firstMiss, "missed card was never asked again");
  assert.ok(nextAsk - firstMiss <= 6, `came back only after ${nextAsk - firstMiss} questions`);
});

test("the same question is not shown twice in a row when there are others", () => {
  const questions = bank("a", 5);
  const state = emptyState();
  const { shown } = play(state, questions, 200, () => WRONG);
  for (let i = 1; i < shown.length; i++) assert.notEqual(shown[i], shown[i - 1]);
});

test("the topic the student gets wrong comes up far more often than the one she knows", () => {
  const questions = [...bank("hard", 20), ...bank("easy", 20)];
  const state = emptyState();
  const { shown } = play(state, questions, 600, (q) => (q.topic === "hard" ? WRONG : RIGHT));
  const last = shown.slice(200);
  const hard = last.filter((id) => id.startsWith("hard")).length;
  assert.ok(hard > last.length * 0.75, `hard topic only ${hard}/${last.length}`);
});

test("with otherwise identical cards, the weaker topic is practised far more often", () => {
  const questions = [...bank("hard", 10), ...bank("easy", 10)];
  const state = emptyState();
  for (const q of questions) state.cards[q.id] = graduated();
  state.topics.hard = { weakness: 0.9, answered: 20 };
  state.topics.easy = { weakness: 0.1, answered: 20 };
  const counts = { hard: 0, easy: 0 };
  const rng = seeded(3);
  for (let i = 0; i < 400; i++) counts[nextQuestion(state, questions, { now: 1000, rng }).question.topic]++;
  assert.ok(counts.hard > counts.easy * 3, JSON.stringify(counts));
});

test("new cards are introduced mostly from the weaker topic", () => {
  const questions = [...bank("hard", 10), ...bank("easy", 10)];
  const state = emptyState();
  state.topics.hard = { weakness: 0.9, answered: 20 };
  state.topics.easy = { weakness: 0.1, answered: 20 };
  const counts = { hard: 0, easy: 0 };
  const rng = seeded(8);
  for (let i = 0; i < 400; i++) {
    const next = nextQuestion(state, questions, { now: 0, rng });
    assert.equal(next.mode, "new");
    counts[next.question.topic]++;
  }
  assert.ok(counts.hard > counts.easy * 2, JSON.stringify(counts));
});

test("a card just shown is not repeated even when it is the only one due", () => {
  const questions = bank("a", 2);
  const state = emptyState();
  state.cards["a-0"] = review(newCard(), WRONG, 0); // due after a minute
  state.cards["a-1"] = graduated(); // due tomorrow
  const next = nextQuestion(state, questions, { recent: ["a-0"], now: 5 * MIN, rng: seeded(9) });
  assert.equal(next.question.id, "a-1");
});

test("the quiz never runs out: with everything learnt and nothing due, it still asks", () => {
  const questions = bank("a", 3);
  const state = emptyState();
  for (const q of questions) state.cards[q.id] = graduated();
  const next = nextQuestion(state, questions, { now: 1000, rng: seeded(2) });
  assert.equal(next.mode, "ahead");
});

test("while nothing is due, new material keeps coming instead of the same few cards", () => {
  const questions = bank("a", 40);
  const state = emptyState();
  // A fast, accurate student: everything right, a question every 20 s.
  const { shown } = play(state, questions, 30, () => RIGHT);
  assert.equal(new Set(shown).size, 30, `repeated cards: ${shown.join(" ")}`);
});

test("when practising ahead, a card answered a moment ago is rarely picked", () => {
  const questions = bank("a", 2);
  const state = emptyState();
  const card = graduated();
  state.cards["a-0"] = { ...card, last: 60 * MIN - 20_000 }; // 20 s ago
  state.cards["a-1"] = { ...card, last: 0 }; // an hour ago
  const rng = seeded(10);
  let justSeen = 0;
  for (let i = 0; i < 200; i++) if (nextQuestion(state, questions, { now: 60 * MIN, rng }).question.id === "a-0") justSeen++;
  assert.ok(justSeen < 10, `just-seen card picked ${justSeen}/200 times`);
});

test("new cards within a topic come in bank order", () => {
  const questions = bank("a", 10);
  const state = emptyState();
  const next = nextQuestion(state, questions, { now: 0, rng: seeded(5) });
  assert.equal(next.question.id, "a-0");
});

test("only enabled topics are asked", () => {
  const questions = [...bank("a", 5), ...bank("b", 5)];
  const state = emptyState();
  const rng = seeded(6);
  for (let i = 0; i < 50; i++) {
    const next = nextQuestion(state, questions, { enabledTopics: new Set(["b"]), now: i, rng });
    assert.equal(next.question.topic, "b");
  }
  assert.equal(nextQuestion(state, questions, { enabledTopics: new Set(), now: 0 }), null);
});

test("mastery counts graduated cards only", () => {
  const questions = bank("a", 4);
  const state = emptyState();
  state.cards["a-0"] = graduated();
  state.cards["a-1"] = review(newCard(), RIGHT, 0);
  assert.equal(mastery(state, questions, "a"), 0.25);
});

// Two questions on idea x and one on idea y, all in one topic, x first in bank order.
const siblings = () => [
  { id: "a-0", topic: "a", ideas: ["x"] },
  { id: "a-1", topic: "a", ideas: ["x"] },
  { id: "a-2", topic: "a", ideas: ["y"] },
];

test("a question on the idea just answered waits while another idea is available", () => {
  const state = emptyState();
  state.cards["a-0"] = graduated();
  const now = state.cards["a-0"].last + 1 * MIN;
  const next = nextQuestion(state, siblings(), { recent: ["a-0"], now, rng: seeded(1) });
  assert.equal(next.question.id, "a-2");
});

test("once the idea was met long enough ago, its other questions come again", () => {
  const state = emptyState();
  state.cards["a-0"] = graduated();
  const now = state.cards["a-0"].last + 11 * MIN;
  const next = nextQuestion(state, siblings(), { recent: [], now, rng: seeded(1) });
  assert.equal(next.question.id, "a-1");
});

test("a question on another topic's idea counts too", () => {
  const questions = [
    { id: "a-0", topic: "a", ideas: ["x"] },
    { id: "b-0", topic: "b", ideas: ["x"] },
    { id: "b-1", topic: "b", ideas: ["y"] },
  ];
  const state = emptyState();
  state.cards["a-0"] = graduated();
  const now = state.cards["a-0"].last + 1 * MIN;
  const next = nextQuestion(state, questions, { enabledTopics: new Set(["b"]), recent: [], now, rng: seeded(1) });
  assert.equal(next.question.id, "b-1");
});

test("a missed question returns on its learning step even though it shares its own idea", () => {
  const state = emptyState();
  state.cards["a-0"] = review(newCard(), WRONG, 0);
  const next = nextQuestion(state, siblings(), { recent: [], now: 2 * MIN, rng: seeded(1) });
  assert.deepEqual([next.question.id, next.mode], ["a-0", "due"]);
});

test("when every question shares a recently met idea, the one met longest ago comes", () => {
  const questions = [
    { id: "a-0", topic: "a", ideas: ["x"] },
    { id: "a-1", topic: "a", ideas: ["y"] },
    { id: "a-2", topic: "a", ideas: ["x"] },
    { id: "a-3", topic: "a", ideas: ["y"] },
  ];
  const state = emptyState();
  state.cards["a-0"] = review(graduated(), RIGHT, 2 * DAY + 2 * MIN);
  state.cards["a-1"] = review(graduated(), RIGHT, 2 * DAY);
  const now = 2 * DAY + 3 * MIN;
  const next = nextQuestion(state, questions, { recent: ["a-0", "a-1"], now, rng: seeded(1) });
  assert.equal(next.question.id, "a-3");
});

test("a new card on a recently met idea still comes before practising ahead", () => {
  const questions = [
    { id: "a-0", topic: "a", ideas: ["x"] },
    { id: "a-1", topic: "a", ideas: ["y"] },
    { id: "a-2", topic: "a", ideas: ["y"] },
  ];
  const state = emptyState();
  state.cards["a-0"] = graduated();
  state.cards["a-1"] = review(graduated(), RIGHT, state.cards["a-0"].last + 29 * MIN);
  const now = state.cards["a-0"].last + 30 * MIN;
  const next = nextQuestion(state, questions, { recent: ["a-1"], now, rng: seeded(1) });
  assert.deepEqual([next.question.id, next.mode], ["a-2", "new"]);
});

test("a due card waits while a sibling was answered within the gap, even when the card was answered since", () => {
  const state = emptyState();
  state.cards["a-1"] = review(newCard(), RIGHT, 0.5 * MIN);
  state.cards["a-0"] = review(newCard(), WRONG, 1 * MIN);
  const next = nextQuestion(state, siblings(), { recent: [], now: 2.5 * MIN, rng: seeded(1) });
  assert.deepEqual([next.question.id, next.mode], ["a-2", "new"]);
});

test("practising ahead skips cards whose idea was just met", () => {
  const state = emptyState();
  state.cards["a-2"] = graduated();
  state.cards["a-1"] = review(graduated(), RIGHT, 11 * MIN);
  state.cards["a-0"] = review(graduated(), RIGHT, 39 * MIN);
  for (let seed = 1; seed <= 20; seed++) {
    const next = nextQuestion(state, siblings(), { recent: [], now: 41 * MIN, rng: seeded(seed) });
    assert.deepEqual([next.question.id, next.mode], ["a-2", "ahead"]);
  }
});
