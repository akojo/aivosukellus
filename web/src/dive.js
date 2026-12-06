// Dive scoring: right answers sink the diver deeper. Pure functions.

import { PARTIAL, RIGHT } from "./srs.js";

// Real ocean zones; the background and creatures change as the diver passes them.
export const ZONES = [
  { from: 0, name: "Valoisa vyöhyke", creature: "krill" },
  { from: 200, name: "Hämärävyöhyke", creature: "jelly" },
  { from: 1000, name: "Keskiyön vyöhyke", creature: "angler" },
  { from: 4000, name: "Syvyysvyöhyke", creature: "squid" },
  { from: 6000, name: "Hadaalivyöhyke", creature: "isopod" },
  { from: 10935, name: "Challengerin syvänteen pohja", creature: "isopod" },
  { from: 11000, name: "Tuntematon syvyys", creature: "eye" },
];

export function zoneAt(depth) {
  let zone = ZONES[0];
  for (const z of ZONES) if (depth >= z.from) zone = z;
  return zone;
}

const BASE_METERS = { 1: 30, 2: 45, 3: 60 };
const OPEN_BONUS = 25;

/** Streak multiplier: +10 % per consecutive right answer, capped at 2x. */
export function multiplier(streak) {
  return Math.min(2, 1 + 0.1 * streak);
}

/** Metres gained for an answer. `streak` is the streak before this answer. */
export function metersFor(question, grade, streak) {
  if (grade !== RIGHT && grade !== PARTIAL) return 0;
  const base = BASE_METERS[question.level] + (question.type === "open" ? OPEN_BONUS : 0);
  const m = grade === RIGHT ? base * multiplier(streak) : base / 2;
  return Math.round(m);
}

/** Next streak after an answer: partial keeps it, wrong resets it. */
export function nextStreak(streak, grade) {
  if (grade === RIGHT) return streak + 1;
  if (grade === PARTIAL) return streak;
  return 0;
}

export function formatDepth(m) {
  return `${Math.round(m).toLocaleString("fi-FI")} m`;
}
