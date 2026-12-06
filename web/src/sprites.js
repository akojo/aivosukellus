// Hand-made pixel sprites for the ocean background, rendered as crisp SVG.
// Each sprite is rows of characters; each character maps to a palette colour, "." is transparent.

import { h } from "./dom.js";

export const PALETTE = {
  p: "#ff5d8f", // pink
  o: "#ff9a6b", // orange
  c: "#4de3ff", // cyan
  b: "#2a7fa8", // deep blue
  d: "#1b3050", // dark navy
  y: "#fff27a", // lure yellow
  w: "#e8f1ff", // white
  k: "#050a14", // black
  g: "#7d93b8", // grey-blue
  v: "#b78cff", // violet
  r: "#ff4a2a", // ember red
  e: "#ffb347", // ember glow
};

export const SPRITES = {
  krill: [
    ".....oooo.....",
    "...oooooooo...",
    "ooooooooooookw",
    "..p.p.p.p.ooo.",
    ".p.p.p.p.p....",
  ],
  jelly: [
    "..vvvvv..",
    ".vvvvvvv.",
    "vvvwvvvvv",
    "vvvvvvvvv",
    "v.v.v.v.v",
    "v.v.v.v.v",
    ".v.v..v.v",
    ".v....v..",
  ],
  angler: [
    ".......y.......",
    "......g........",
    ".....g.........",
    "...ddddddd.....",
    "..ddddddddd..dd",
    ".ddydddddddddd.",
    "dddddddddddddd.",
    "dwdwdwddddd..dd",
    ".ddddddddd.....",
  ],
  squid: [
    "....pp....",
    "...pppp...",
    "..pppppp..",
    "..pppppp..",
    "..pwppwp..",
    "..pppppp..",
    ".p.p.p.p..",
    "p..p..p..p",
    "p..p..p..p",
  ],
  isopod: [
    "..gggggggg..",
    ".gwggggggggg",
    "gggggggggggg",
    ".g.g.g.g.g..",
  ],
  eye: [
    "..cccccc..",
    ".cwwwwwwc.",
    "cwwwkkwwwc",
    "cwwkkkkwwc",
    ".cwwwwwwc.",
    "..cccccc..",
  ],
  ghostfish: [
    "....www.......",
    "..wwkww.w.w.w.",
    "wwwwwwwwwwwwww",
    "..wwwww.w.w.w.",
    "....www.......",
  ],
  neuron: [
    "c..c............",
    ".c.c............",
    "..cvvv..........",
    "ccvvwvvcccccc.c.",
    "..cvvvv......cc.",
    ".c.vvv.......c.c",
    "c...c...........",
  ],
  wisp: [
    "..wwwww..",
    ".wwvwwvw.",
    ".wwwwwww.",
    ".wwwwwww.",
    ".w.ww.ww.",
    "..w..w...",
  ],
  ember: [
    "...r...",
    "..rer..",
    ".reyer.",
    "reyyyer",
    ".reyer.",
    "..rer..",
    "...r...",
  ],
  fish: [
    "...cccc...",
    "..cccccc.c",
    "ccckcccccc",
    "..cccccc.c",
    "...cccc...",
  ],
};

export function sprite(name, scale = 4, extraClass = "") {
  const rows = SPRITES[name];
  const width = rows[0].length;
  let rects = "";
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch !== ".") rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PALETTE[ch]}"/>`;
    });
  });
  return h("span", {
    class: `sprite ${extraClass}`,
    "aria-hidden": "true",
    html: `<svg viewBox="0 0 ${width} ${rows.length}" width="${width * scale}" height="${rows.length * scale}" shape-rendering="crispEdges">${rects}</svg>`,
  });
}

// Background colour per depth: lighter teal near the surface, black in the
// trench, then a tint for each imaginary zone, glowing red towards the core.
const STOPS = [
  [0, [16, 74, 104]],
  [200, [11, 42, 70]],
  [1000, [8, 22, 42]],
  [4000, [5, 10, 20]],
  [11000, [2, 4, 9]],
  [14000, [5, 18, 24]],
  [17000, [18, 8, 34]],
  [21000, [8, 14, 28]],
  [26000, [46, 10, 4]],
];

export function waterColour(depth) {
  for (let i = 1; i < STOPS.length; i++) {
    const [d1, c1] = STOPS[i];
    const [d0, c0] = STOPS[i - 1];
    if (depth <= d1) {
      const t = (depth - d0) / (d1 - d0);
      return `rgb(${c0.map((v, j) => Math.round(v + (c1[j] - v) * t)).join(",")})`;
    }
  }
  return `rgb(${STOPS.at(-1)[1].join(",")})`;
}

/** Ambient layer: drifting bubbles and a few creatures of the current zone. */
export function ocean(creature) {
  const layer = h("div", { class: "ocean", "aria-hidden": "true" });
  for (let i = 0; i < 14; i++) {
    layer.append(h("span", {
      class: "bubble",
      style: `left:${Math.random() * 100}%;animation-delay:-${Math.random() * 12}s;animation-duration:${8 + Math.random() * 8}s;width:${3 + Math.random() * 5}px`,
    }));
  }
  for (let i = 0; i < 3; i++) {
    const s = sprite(creature, 3 + Math.floor(Math.random() * 3), "swimmer");
    s.style.cssText = `top:${15 + Math.random() * 70}%;animation-delay:-${Math.random() * 40}s;animation-duration:${30 + Math.random() * 25}s`;
    if (i % 2) s.classList.add("rtl");
    layer.append(s);
  }
  return layer;
}
