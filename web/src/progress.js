// The student's stored progress: one Firestore document per user.

import { metersFor, nextStreak } from "./dive.js";
import { newCard, review, RIGHT, updateTopic } from "./srs.js";

export function emptyProgress() {
  return {
    v: 1,
    cards: {},
    topics: {},
    dive: { depth: 0, streak: 0, answered: 0, right: 0 },
    best: { depth: 0, streak: 0 },
    totals: { answered: 0, right: 0, dives: 0 },
    disabledTopics: [],
  };
}

/** Fills in fields missing from an older or partial document. */
export function normalize(doc) {
  const base = emptyProgress();
  if (!doc) return base;
  return {
    ...base,
    ...doc,
    dive: { ...base.dive, ...doc.dive },
    best: { ...base.best, ...doc.best },
    totals: { ...base.totals, ...doc.totals },
  };
}

/** Applies one answer and returns { progress, meters }. Does not mutate the input. */
export function recordAnswer(p, question, grade, now) {
  const meters = metersFor(question, grade, p.dive.streak);
  const streak = nextStreak(p.dive.streak, grade);
  const right = grade === RIGHT ? 1 : 0;
  const dive = {
    depth: p.dive.depth + meters,
    streak,
    answered: p.dive.answered + 1,
    right: p.dive.right + right,
  };
  return {
    meters,
    progress: {
      ...p,
      cards: { ...p.cards, [question.id]: review(p.cards[question.id] ?? newCard(), grade, now) },
      topics: { ...p.topics, [question.topic]: updateTopic(p.topics[question.topic], grade) },
      dive,
      best: { depth: Math.max(p.best.depth, dive.depth), streak: Math.max(p.best.streak, streak) },
      totals: { ...p.totals, answered: p.totals.answered + 1, right: p.totals.right + right },
    },
  };
}

/** Ends the current dive (back to the surface); best records are kept. */
export function surface(p) {
  if (p.dive.answered === 0) return p;
  return { ...p, dive: emptyProgress().dive, totals: { ...p.totals, dives: p.totals.dives + 1 } };
}
