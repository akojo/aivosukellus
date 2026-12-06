import { test } from "node:test";
import assert from "node:assert/strict";
import { fireballReason, STREAK_STEP } from "./fireball.js";
import { PARTIAL, RIGHT, WRONG } from "./srs.js";

const mc = { type: "mc", level: 1 };
const hardOpen = { type: "open", level: 3 };
const dive = (streak, depth = 100) => ({ streak, depth });

test("a streak earns the award when it reaches each multiple of the step, and only then", () => {
  const at = (from, to, grade = RIGHT) => fireballReason({ question: mc, grade, graded: true, before: dive(from), after: dive(to) });
  assert.ok(at(STREAK_STEP - 1, STREAK_STEP));
  assert.ok(at(2 * STREAK_STEP - 1, 2 * STREAK_STEP));
  assert.equal(at(STREAK_STEP, STREAK_STEP + 1), null);
  assert.equal(at(STREAK_STEP - 2, STREAK_STEP - 1), null);
  // A partial answer keeps the streak where it is: no second award for standing still.
  assert.equal(at(STREAK_STEP, STREAK_STEP, PARTIAL), null);
});

test("full marks from the grader on a hardest open question earn the award; self-assessment does not", () => {
  const open = (question, grade, graded) => fireballReason({ question, grade, graded, before: dive(0), after: dive(grade === RIGHT ? 1 : 0) });
  assert.ok(open(hardOpen, RIGHT, true));
  assert.equal(open(hardOpen, RIGHT, false), null);
  assert.equal(open(hardOpen, PARTIAL, true), null);
  assert.equal(open({ type: "open", level: 2 }, RIGHT, true), null);
  assert.equal(open({ type: "mc", level: 3 }, RIGHT, true), null);
});

test("diving past the bottom of the ocean earns the award once, on the answer that crosses into it", () => {
  const sink = (from, to) => fireballReason({ question: mc, grade: RIGHT, graded: true, before: dive(1, from), after: dive(2, to) });
  assert.ok(sink(10_990, 11_050));
  assert.ok(sink(10_990, 11_000), "landing exactly on the boundary counts");
  assert.equal(sink(11_000, 11_060), null, "already there before the answer");
  assert.equal(sink(11_050, 11_110), null);
  assert.equal(sink(10_000, 10_060), null);
});

test("an ordinary wrong answer earns nothing", () => {
  assert.equal(fireballReason({ question: mc, grade: WRONG, graded: true, before: dive(5), after: dive(0) }), null);
});
