// Question renderers. Each renders the question into a card element and calls
// `done(grade, review)` once answered, where `review` is a node with the
// type-specific feedback (correct answer, LLM feedback, ...). Open answers may
// instead call `done` again later with a corrected grade (see overrides).

import { h, shuffle } from "./dom.js";
import { PARTIAL, RIGHT, WRONG } from "./srs.js";
import { gradeOpenAnswer } from "./firebase.js";
import { failureReason } from "./grading.js";

const TYPE_LABEL = {
  mc: "Monivalinta",
  tf: "Tosi vai epätosi?",
  order: "Järjestä",
  match: "Yhdistä",
  open: "Vastaa omin sanoin",
};

function gradeFromFraction(f) {
  if (f >= 1) return RIGHT;
  if (f >= 0.5) return PARTIAL;
  return WRONG;
}

/**
 * Renders `q`. `ctx.keys` is a registry the dive screen routes keydowns to:
 * ctx.keys.set(handler) replaces the current one.
 */
export function renderQuestion(q, ctx, done) {
  const body = h("div", { class: "q-body" });
  const card = h("section", { class: "panel question" },
    h("div", { class: "q-meta" }, h("span", { class: "tag" }, TYPE_LABEL[q.type]), h("span", { class: "level" }, "▮".repeat(q.level) + "▯".repeat(3 - q.level))),
    h("h2", { class: "q-prompt" }, q.prompt),
    body,
  );
  const renderers = { mc: renderMc, tf: renderTf, order: renderOrder, match: renderMatch, open: renderOpen };
  renderers[q.type](q, body, ctx, done);
  return card;
}

function choiceButtons(body, ctx, labels, onPick) {
  const buttons = labels.map((label, i) =>
    h("button", { class: "choice", onclick: () => onPick(i) }, h("span", { class: "key" }, String(i + 1)), h("span", {}, label)),
  );
  body.append(h("div", { class: "choices" }, buttons));
  ctx.keys.set((e) => {
    const n = Number(e.key);
    if (n >= 1 && n <= buttons.length) onPick(n - 1);
  });
  return buttons;
}

function renderMc(q, body, ctx, done) {
  const order = shuffle(q.options.map((_, i) => i));
  let answered = false;
  const buttons = choiceButtons(body, ctx, order.map((i) => q.options[i]), (pick) => {
    if (answered) return;
    answered = true;
    const chosen = order[pick];
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (order[i] === q.correct) b.classList.add("correct");
      else if (i === pick) b.classList.add("wrong");
    });
    done(chosen === q.correct ? RIGHT : WRONG, null);
  });
}

function renderTf(q, body, ctx, done) {
  let answered = false;
  const values = [true, false];
  const buttons = choiceButtons(body, ctx, ["Tosi", "Epätosi"], (pick) => {
    if (answered) return;
    answered = true;
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (values[i] === q.answer) b.classList.add("correct");
      else if (i === pick) b.classList.add("wrong");
    });
    done(values[pick] === q.answer ? RIGHT : WRONG, null);
  });
}

function renderOrder(q, body, ctx, done) {
  // Tap the items in the right order; each tap appends to the sequence.
  // Never start in the right order: that would hand over the answer.
  let items;
  do items = shuffle(q.items.map((text, i) => ({ text, i })));
  while (items.length > 1 && items.every((item, pos) => item.i === pos));
  const sequence = [];
  const list = h("div", { class: "choices" });
  const check = h("button", { class: "btn primary", disabled: true, onclick: submit }, "Tarkista");
  const clear = h("button", { class: "btn", onclick: reset }, "Tyhjennä");
  const buttons = items.map((item, idx) =>
    h("button", { class: "choice", onclick: () => pick(idx) }, h("span", { class: "key" }, "·"), h("span", {}, item.text)),
  );
  list.append(...buttons);
  body.append(h("p", { class: "hint" }, "Napauta kohdat oikeassa järjestyksessä, ensimmäisestä viimeiseen."), list, h("div", { class: "row" }, clear, check));

  function pick(idx) {
    if (sequence.includes(idx)) return;
    sequence.push(idx);
    buttons[idx].classList.add("picked");
    buttons[idx].querySelector(".key").textContent = String(sequence.length);
    check.disabled = sequence.length !== items.length;
  }
  function reset() {
    sequence.length = 0;
    buttons.forEach((b) => { b.classList.remove("picked"); b.querySelector(".key").textContent = "·"; });
    check.disabled = true;
  }
  function submit() {
    if (sequence.length !== items.length) return;
    let ok = 0;
    sequence.forEach((idx, pos) => {
      const good = items[idx].i === pos;
      if (good) ok++;
      buttons[idx].classList.add(good ? "correct" : "wrong");
    });
    [...buttons, check, clear].forEach((b) => { b.disabled = true; });
    const answer = h("ol", { class: "answer-list" }, q.items.map((t) => h("li", {}, t)));
    done(gradeFromFraction(ok / items.length), h("div", {}, h("h3", {}, `Oikea järjestys (${ok}/${items.length} oikein):`), answer));
  }
  ctx.keys.set((e) => {
    const n = Number(e.key);
    if (n >= 1 && n <= buttons.length) pick(n - 1);
    else if (e.key === "Enter") submit();
    else if (e.key === "Backspace") reset();
  });
}

function renderMatch(q, body, ctx, done) {
  // Both columns are shuffled: with the left terms in a fixed order the student
  // learns which row gets which answer instead of what the terms mean.
  const pairs = shuffle(q.pairs);
  const rights = shuffle(pairs.map(([, r]) => r));
  const selects = pairs.map(() =>
    h("select", { class: "match-select" }, h("option", { value: "" }, "— valitse —"), rights.map((r) => h("option", { value: r }, r))),
  );
  // A closed select cuts a long option short, so a choice that doesn't fit is
  // repeated in full under it. 40 px leaves room for the padding and the arrow.
  const measure = document.createElement("canvas").getContext("2d");
  const fits = (s) => {
    measure.font = getComputedStyle(s).font;
    return measure.measureText(s.value).width <= s.clientWidth - 40;
  };
  const chosen = selects.map((s) => {
    const line = h("small", { class: "match-chosen" });
    s.addEventListener("change", () => { line.textContent = fits(s) ? "" : s.value; });
    return line;
  });
  const check = h("button", { class: "btn primary", onclick: submit }, "Tarkista");
  body.append(
    h("div", { class: "match" }, pairs.map(([l], i) =>
      h("label", { class: "match-row" }, h("span", { class: "match-left" }, l), h("span", { class: "match-pick" }, selects[i], chosen[i])))),
    h("div", { class: "row" }, check),
  );
  function submit() {
    if (selects.some((s) => s.value === "")) {
      check.textContent = "Valitse kaikki ensin";
      return;
    }
    let ok = 0;
    selects.forEach((s, i) => {
      const good = s.value === pairs[i][1];
      if (good) ok++;
      s.classList.add(good ? "correct" : "wrong");
      s.disabled = true;
    });
    check.disabled = true;
    const answer = h("ul", { class: "answer-list" }, pairs.map(([l, r]) => h("li", {}, `${l} → ${r}`)));
    done(gradeFromFraction(ok / pairs.length), h("div", {}, h("h3", {}, `Oikeat parit (${ok}/${pairs.length} oikein):`), answer));
  }
  ctx.keys.set((e) => { if (e.key === "Enter" && e.target.tagName !== "SELECT") submit(); });
}

const VERDICT = {
  oikein: { grade: RIGHT, label: "Oikein!" },
  osittain: { grade: PARTIAL, label: "Osittain oikein" },
  vaarin: { grade: WRONG, label: "Ei vielä" },
};

function modelAnswerNode(q) {
  return h("div", { class: "model" },
    h("h3", {}, "Mallivastaus"), h("p", {}, q.modelAnswer),
    h("h3", {}, "Avainkohdat"), h("ul", { class: "answer-list" }, q.keyPoints.map((p) => h("li", {}, p))),
  );
}

function renderOpen(q, body, ctx, done) {
  const input = h("textarea", { class: "answer", rows: 5, maxlength: 2000, placeholder: "Kirjoita vastauksesi tähän…" });
  const submitBtn = h("button", { class: "btn primary", onclick: submit }, "Arvioi");
  const skipBtn = h("button", { class: "btn", onclick: skip }, "En tiedä");
  const status = h("p", { class: "hint" }, "Ctrl+Enter lähettää. Kirjoitusvirheet eivät haittaa.");
  body.append(input, h("div", { class: "row" }, skipBtn, submitBtn), status);
  setTimeout(() => input.focus(), 50);

  ctx.keys.set((e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) submit();
  });

  function lock() {
    input.disabled = true;
    submitBtn.disabled = true;
    skipBtn.disabled = true;
    ctx.keys.set(null);
  }

  function skip() {
    lock();
    status.textContent = "";
    done(WRONG, modelAnswerNode(q));
  }

  async function submit() {
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    lock();
    status.replaceChildren(h("span", { class: "sonar" }, "◉"), " Luotain analysoi vastaustasi…");
    try {
      const result = await gradeOpenAnswer(q.id, text);
      const v = VERDICT[result.arvio] ?? VERDICT.vaarin;
      status.textContent = "";
      done(v.grade, gradedReview(q, result, v, done));
    } catch (err) {
      console.error("grading failed", err);
      status.textContent = "";
      done(null, selfAssess(q, done, failureReason(err)));
    }
  }
}

/** LLM feedback, with a way to correct the grade if the student thinks it was wrong. */
function gradedReview(q, result, verdict, done) {
  const override = h("div", { class: "override" },
    h("span", { class: "hint" }, "Oliko arvio mielestäsi väärä? "),
    [RIGHT, PARTIAL, WRONG].filter((g) => g !== verdict.grade).map((g) =>
      h("button", { class: "btn small", onclick: () => { override.replaceChildren(h("span", { class: "hint" }, "Arvio korjattu.")); done(g, null, true); } },
        g === RIGHT ? "Merkitse oikeaksi" : g === PARTIAL ? "Merkitse osittain oikeaksi" : "Merkitse vääräksi"),
    ),
  );
  return h("div", {},
    h("p", { class: "llm-feedback" }, result.palaute),
    result.puuttuvat?.length ? h("div", {}, h("h3", {}, "Puuttui"), h("ul", { class: "answer-list" }, result.puuttuvat.map((p) => h("li", {}, p)))) : null,
    modelAnswerNode(q),
    override,
  );
}

/** Fallback when the grader is unreachable: the student compares to the model answer herself. */
function selfAssess(q, done, reason) {
  const buttons = h("div", { class: "row" },
    [[RIGHT, "Osasin"], [PARTIAL, "Osittain"], [WRONG, "En osannut"]].map(([g, label]) =>
      h("button", { class: "btn", onclick: () => { buttons.replaceChildren(h("span", { class: "hint" }, `Merkitty: ${label.toLowerCase()}.`)); done(g, null, true); } }, label),
    ),
  );
  return h("div", {},
    h("p", { class: "warn" }, `${reason} Vertaa vastaustasi mallivastaukseen ja arvioi itse:`),
    modelAnswerNode(q),
    buttons,
  );
}
