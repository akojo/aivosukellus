// Spaced-repetition scheduler for a never-ending quiz.
//
// Each card follows an Anki-style lifecycle: a few short learning steps
// (minutes) until it is answered right twice in a row, then review intervals
// in days that grow by the card's ease. Due cards come first, so missed cards
// return within minutes; otherwise new cards are introduced, weakest topic
// first. There is no cap on cards in learning: a cap would make the
// student cycle the same handful of cards while waiting for their next step,
// and a struggling student is already throttled by her due cards. Once every
// card has been seen, the quiz practises ahead, favouring the topics and cards
// she gets wrong most and avoiding ones she has just answered. Questions that
// share an idea are kept apart: right after one, another on the same idea would
// be answered from short-term memory, and its wording could give the answer away.
// So a due card waits while a sibling was answered within IDEA_GAP, as long as
// another due or new card can come instead, and a new card on such an idea is
// passed over for the next one in bank order.
//
// Pure functions only; state is plain JSON so it can be stored as-is.

export const MIN = 60_000;
export const DAY = 24 * 60 * MIN;

/** Learning steps for new and lapsed cards. Graduation lands on GRADUATE_INTERVAL. */
export const LEARNING_STEPS = [1 * MIN, 10 * MIN];
export const GRADUATE_INTERVAL = 1 * DAY;
const MIN_EASE = 1.3;
const START_EASE = 2.5;
const MAX_EASE = 3.0;

/** In practice-ahead, a card answered less than this long ago is rarely picked. */
const FRESH_AFTER = 5 * MIN;
/** The last few cards shown are not repeated straight away, if there is any alternative. */
const RECENT_WINDOW = 3;
/** A due or new question waits while one of its ideas was met less than this long ago, if another due or new question can come instead. */
const IDEA_GAP = 10 * MIN;

export const WRONG = 0;
export const PARTIAL = 1;
export const RIGHT = 2;

export function newCard() {
  return { seen: 0, step: 0, interval: 0, ease: START_EASE, lapses: 0, due: 0, last: 0 };
}

/** True while the card is in its (re)learning steps rather than day-interval review. */
export function isLearning(card) {
  return card.interval === 0;
}

/**
 * Returns the card's next state after an answer graded WRONG, PARTIAL or RIGHT.
 * A right or partial answer before the card is due (practising ahead) leaves
 * its due date alone: otherwise a few early repeats in one evening would
 * multiply its interval into months. The first early partial since a review
 * still lowers a review card's ease, and early misses count in full.
 */
export function review(card, grade, now) {
  const c = { ...card, seen: card.seen + 1, last: now };
  if (grade !== WRONG && card.seen > 0 && now < card.due) {
    // Only the first early answer since the last scheduled review costs ease
    // (until then `last` is exactly `due - interval`): repeated early partials
    // in one sitting must not cost more than a miss would.
    const firstEarly = card.last <= card.due - card.interval;
    if (grade === PARTIAL && !isLearning(card) && firstEarly) c.ease = Math.max(MIN_EASE, c.ease - 0.15);
    return c;
  }

  if (grade === WRONG) {
    c.lapses += 1;
    if (!isLearning(card)) c.ease = Math.max(MIN_EASE, c.ease - 0.2);
    c.step = 0;
    c.interval = 0;
    c.due = now + LEARNING_STEPS[0];
    return c;
  }

  if (isLearning(card)) {
    if (grade === PARTIAL) {
      c.due = now + LEARNING_STEPS[c.step];
      return c;
    }
    c.step += 1;
    if (c.step >= LEARNING_STEPS.length) {
      c.step = 0;
      c.interval = GRADUATE_INTERVAL;
      c.due = now + c.interval;
    } else {
      c.due = now + LEARNING_STEPS[c.step];
    }
    return c;
  }

  if (grade === PARTIAL) {
    c.ease = Math.max(MIN_EASE, c.ease - 0.15);
    c.interval = Math.max(GRADUATE_INTERVAL, Math.round(c.interval * 1.2));
  } else {
    c.ease = Math.min(MAX_EASE, c.ease + 0.05);
    c.interval = Math.round(c.interval * c.ease);
  }
  c.due = now + c.interval;
  return c;
}

/**
 * How hard the student finds a topic, 0 (always right) .. 1 (always wrong),
 * as an exponential moving average so recent answers count most.
 * An unseen topic starts in the middle.
 */
export function updateTopic(topic, grade) {
  const miss = grade === RIGHT ? 0 : grade === PARTIAL ? 0.5 : 1;
  const t = topic ?? { weakness: 0.5, answered: 0 };
  return { weakness: t.weakness * 0.75 + miss * 0.25, answered: t.answered + 1 };
}

function topicWeight(state, topicId) {
  const weakness = state.topics[topicId]?.weakness ?? 0.5;
  return 0.5 + 2 * weakness; // 0.5 .. 2.5: the weakest topic comes up 5x as often as a mastered one
}

function pickWeighted(items, weightOf, rng) {
  const weights = items.map(weightOf);
  const total = weights.reduce((a, b) => a + b, 0);
  let r = rng() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r < 0) return items[i];
  }
  return items[items.length - 1];
}

/**
 * Returns q => how long ago the most recently met of q's ideas was met (Infinity if never).
 * A due card's own answers don't count, so its learning steps are not held back
 * by itself; any other card's do, or a card that alone met its idea a moment
 * ago would look spaced and come straight back.
 */
function sinceIdeaOf(state, questions, now) {
  const latest = new Map(); // idea -> the two most recent answers [{id, last}], newest first
  for (const q of questions) {
    const card = state.cards[q.id];
    if (!(card?.seen > 0)) continue;
    const { last } = card;
    for (const idea of q.ideas ?? []) {
      const top = latest.get(idea) ?? [];
      latest.set(idea, [...top, { id: q.id, last }].sort((a, b) => b.last - a.last).slice(0, 2));
    }
  }
  return (q) => {
    const card = state.cards[q.id];
    const due = card?.seen > 0 && card.due <= now;
    let newest = -Infinity;
    for (const idea of q.ideas ?? []) {
      const met = latest.get(idea)?.find((a) => !due || a.id !== q.id);
      if (met) newest = Math.max(newest, met.last);
    }
    return now - newest;
  };
}

/**
 * Chooses the next question.
 *
 * @param state    { cards: {id: card}, topics: {id: {weakness, answered}} }
 * @param questions the bank, in introduction order (basics first within a topic); each may list its `ideas`
 * @param opts     { enabledTopics?: Set<string>, recent?: string[], now: number, rng?: () => number }
 * @returns { question, mode } where mode is "due" | "new" | "ahead", or null if no question is enabled
 */
export function nextQuestion(state, questions, { enabledTopics, recent = [], now, rng = Math.random }) {
  const pool = enabledTopics ? questions.filter((q) => enabledTopics.has(q.topic)) : questions;
  if (pool.length === 0) return null;

  const recentSet = new Set(recent.slice(-RECENT_WINDOW));
  const fresh = pool.filter((q) => !recentSet.has(q.id));
  const candidates = fresh.length > 0 ? fresh : pool;

  const cardOf = (q) => state.cards[q.id];
  const seen = candidates.filter((q) => cardOf(q)?.seen > 0);
  const unseen = candidates.filter((q) => !(cardOf(q)?.seen > 0));
  const due = seen.filter((q) => cardOf(q).due <= now);

  // Questions on the same idea are kept apart: due and new cards whose ideas
  // were met over IDEA_GAP ago come first, in that order. Only when there are
  // none does the due or new card whose ideas were met longest ago come, so a
  // small topic on its own keeps introducing new cards instead of stalling.
  const sinceIdea = sinceIdeaOf(state, questions, now);
  const spaced = (qs) => qs.filter((q) => sinceIdea(q) >= IDEA_GAP);
  const longestAgo = (qs) => {
    const longest = Math.max(...qs.map(sinceIdea));
    return qs.filter((q) => sinceIdea(q) === longest);
  };

  // 1. Anything due: weighted towards weak topics, lapse-prone and long-overdue cards.
  const pickDue = (qs) => ({
    question: pickWeighted(
      qs,
      (q) => {
        const c = cardOf(q);
        const span = isLearning(c) ? LEARNING_STEPS[c.step] : c.interval;
        const overdue = Math.min(3, (now - c.due) / span);
        return topicWeight(state, q.topic) * (1 + 0.5 * c.lapses) * (1 + overdue);
      },
      rng,
    ),
    mode: "due",
  });
  // 2. A new card. The topic is drawn by weakness; within it, cards come in bank
  //    order, skipping a card whose idea was just met.
  const pickNew = (qs) => {
    const byTopic = new Map();
    for (const q of qs) if (!byTopic.has(q.topic)) byTopic.set(q.topic, q);
    return { question: pickWeighted([...byTopic.values()], (q) => topicWeight(state, q.topic), rng), mode: "new" };
  };
  const spacedDue = spaced(due);
  if (spacedDue.length > 0) return pickDue(spacedDue);
  const spacedNew = spaced(unseen);
  if (spacedNew.length > 0) return pickNew(spacedNew);
  if (due.length > 0) return pickDue(longestAgo(due));
  if (unseen.length > 0) return pickNew(longestAgo(unseen));

  // 3. Nothing due and nothing new: practise ahead. Weak topics, low ease and
  //    frequent lapses come up most. A card answered a moment ago is nearly
  //    excluded (freshness ramps up over FRESH_AFTER), and long-unseen cards get
  //    a boost so everything resurfaces eventually.
  const spacedSeen = spaced(seen);
  const question = pickWeighted(
    spacedSeen.length > 0 ? spacedSeen : longestAgo(seen),
    (q) => {
      const c = cardOf(q);
      const tw = topicWeight(state, q.topic);
      const difficulty = (MAX_EASE + 0.2 - c.ease) * (1 + c.lapses);
      const elapsed = now - c.last;
      const freshness = Math.min(1, elapsed / FRESH_AFTER) ** 2;
      const age = 1 + Math.min(5, elapsed / (30 * MIN));
      return tw * tw * difficulty * (0.01 + freshness) * age;
    },
    rng,
  );
  return { question, mode: "ahead" };
}

/** Share of a topic's cards that have graduated to day intervals: a "learnt" measure for the progress view. */
export function mastery(state, questions, topicId) {
  const qs = questions.filter((q) => q.topic === topicId);
  if (qs.length === 0) return 0;
  const learnt = qs.filter((q) => {
    const c = state.cards[q.id];
    return c && c.seen > 0 && !isLearning(c);
  }).length;
  return learnt / qs.length;
}
