// The Fireball award: an easter egg for exceptional moments in a dive. Nothing
// is recorded; it only puts on a show. The reasons are rare on purpose.

import { ZONES } from "./dive.js";
import { h } from "./dom.js";
import { RIGHT } from "./srs.js";

/** Every this many right answers in a row earns the award. Above the 10 that maxes the multiplier. */
export const STREAK_STEP = 15;
const ABYSS = ZONES[ZONES.length - 1].from;

/**
 * Why this answer earns the award, or null.
 * @param question the question answered
 * @param grade    its grade
 * @param graded   true when the grade came from the grader, not the student's own assessment or override
 * @param before   the dive ({ depth, streak }) before the answer
 * @param after    the dive after it
 */
export function fireballReason({ question, grade, graded, before, after }) {
  if (after.streak > before.streak && after.streak % STREAK_STEP === 0) {
    return `${after.streak} oikein putkeen!`;
  }
  if (question.type === "open" && question.level === 3 && grade === RIGHT && graded) {
    return "Täydet pisteet vaikeimpaan avoimeen kysymykseen!";
  }
  if (before.depth < ABYSS && after.depth >= ABYSS) {
    return "Sukelsit tuntemattomaan syvyyteen!";
  }
  return null;
}

// ---------- the show ----------

const COLOURS = {
  r: "#e8262b", // dragon red
  R: "#8f1218", // dark red
  o: "#ff8a1f", // flame orange
  y: "#ffe14d", // flame yellow
  w: "#fff7d6", // teeth, highlights
  k: "#140707", // label black
  a: "#c9661a", // whisky amber
  A: "#8a3f0e", // dark amber
  g: "#e9d9c4", // glass
};

// The label's fire-breathing dragon, facing right.
const DRAGON = [
  "...RR...............",
  "....RR..............",
  ".....RRrrrr.........",
  "....rrrrrrrrr.......",
  "...rrrrrrrrrrrr.....",
  "..rrrrrrrykrrrrrr...",
  "..rrrrrrryyrrrrrrrr.",
  ".rrrrrrrrrrrrrrrrrrr",
  ".rrrrrrrrrrrrrrRRRRR",
  ".rrrrrrrrrrrw.w.w...",
  ".rrrrrrrrrr.........",
  ".rrrrrrrrrrw.w.w....",
  "..rrrrrrrrrrrrrrrr..",
  "..RrrrrrrrrrrrrRR...",
  "...RRrrrrrrrRR......",
  "....RRRRRRRR........",
];

const FLAME = [
  "....rr.....r....",
  "..rroorr..ror...",
  "rrooyyoorroyor..",
  "ooyyyyyyyooyyorr",
  "yyyyyyyyyyyyyyor",
  "ooyyyyyyyooyyorr",
  "rrooyyoorroyor..",
  "..rroorr..ror...",
  "....rr.....r....",
];

const BOTTLE = [
  "...rrrr...",
  "...rrrr...",
  "...RRRR...",
  "...gAAg...",
  "...gaag...",
  "...gaag...",
  "..gaaaag..",
  ".gaaaaaag.",
  "gaaaaaaaag",
  "gaaaaaaaag",
  "gkkkkkkkkg",
  "gkrrkkkkkg",
  "gkrrrkoykg",
  "gkkrrryykg",
  "gkkrrrkokg",
  "gkkkkkkkkg",
  "gaaaaaaaag",
  "gaaaaaaaag",
  "gAaaaaaaAg",
  ".gggggggg.",
];

function pixels(rows, scale, cls) {
  const width = Math.max(...rows.map((r) => r.length));
  let rects = "";
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch !== ".") rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${COLOURS[ch]}"/>`;
  }));
  return h("span", {
    class: cls,
    "aria-hidden": "true",
    html: `<svg viewBox="0 0 ${width} ${rows.length}" width="${width * scale}" height="${rows.length * scale}" shape-rendering="crispEdges">${rects}</svg>`,
  });
}

function embers(count) {
  const tints = ["#ffe14d", "#ff8a1f", "#e8262b", "#fff7d6"];
  return Array.from({ length: count }, (_, i) => {
    const size = 4 + (i % 4) * 2;
    return h("span", {
      class: "ember",
      style: `left:${Math.random() * 100}%;width:${size}px;height:${size}px;background:${tints[i % tints.length]};`
        + `animation-duration:${2.2 + Math.random() * 2.5}s;animation-delay:${Math.random() * 1.5}s;`
        + `--drift:${Math.round(Math.random() * 120 - 60)}px;`,
    });
  });
}

let open = null;

/**
 * Shows the award over everything; any key or click dismisses it, after a moment.
 * Returns false when another award is already showing, so the caller can keep its own for later.
 */
export function showFireball(reason) {
  if (open) return false;
  const shownAt = Date.now();
  let closed = false;
  const overlay = h("div", { class: "fireball", role: "dialog", "aria-modal": "true", tabindex: "-1", "aria-label": `Fireball-palkinto: ${reason}` },
    h("div", { class: "fireball-flash" }),
    h("div", { class: "fireball-embers" }, embers(48)),
    h("div", { class: "fireball-stage" },
      h("div", { class: "fireball-art" },
        pixels(BOTTLE, 9, "fireball-bottle"),
        h("span", { class: "fireball-dragon" }, pixels(DRAGON, 8, "fireball-head"), pixels(FLAME, 8, "fireball-flame")),
      ),
      h("div", { class: "fireball-word", "data-text": "FIREBALL" }, "FIREBALL"),
      h("div", { class: "fireball-title" }, "★ PALKINTO ★"),
      h("p", { class: "fireball-reason" }, reason),
      h("p", { class: "fireball-hint" }, "Olet liekeissä! (paina mitä tahansa)"),
    ),
  );

  const close = () => {
    if (closed || Date.now() - shownAt < 800) return; // the key that earned it must not dismiss it
    closed = true;
    clearTimeout(timer);
    window.removeEventListener("keydown", onKey, true);
    if (open === overlay) open = null;
    overlay.classList.add("closing");
    setTimeout(() => overlay.remove(), 400);
  };
  // Capture phase, so the key never reaches the quiz's own handler (Enter would also move on).
  const onKey = (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!e.repeat) close();
  };
  window.addEventListener("keydown", onKey, true);
  overlay.addEventListener("click", close);
  const timer = setTimeout(close, 9000);

  document.body.append(overlay);
  overlay.focus({ preventScroll: true }); // nothing underneath keeps focus (Space on a button)
  document.body.classList.add("shake");
  setTimeout(() => document.body.classList.remove("shake"), 700);
  open = overlay;
  return true;
}

/** Typing "fireball" anywhere outside a text field shows the award too. */
export function listenForSecret() {
  let typed = "";
  document.addEventListener("keydown", (e) => {
    if (["TEXTAREA", "INPUT", "SELECT"].includes(e.target.tagName) || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
    typed = (typed + e.key.toLowerCase()).slice(-8);
    if (typed === "fireball") showFireball("Löysit salaisen pullon!");
  });
}
