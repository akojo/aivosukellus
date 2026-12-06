import "@fontsource/vt323";
import "./style.css";
import { formatDepth, multiplier, zoneAt } from "./dive.js";
import { h, mount } from "./dom.js";
import { fireballReason, listenForSecret, showFireball } from "./fireball.js";
import { hasAccess, loadBank, loadProgress, logOut, saveProgress, signIn, watchUser } from "./firebase.js";
import { emptyProgress, normalize, recordAnswer, surface } from "./progress.js";
import { renderQuestion } from "./quiz.js";
import { ocean, sprite, waterColour } from "./sprites.js";
import { mastery, nextQuestion, PARTIAL, RIGHT } from "./srs.js";

const app = document.getElementById("app");
const water = document.getElementById("water");

let user = null;
let bank = null; // { version, topics, questions }
let progress = emptyProgress();
let recent = []; // ids shown this session, for the scheduler's no-immediate-repeat rule
let keyHandler = null;
let currentCreature = null;

document.addEventListener("keydown", (e) => {
  // Held keys would chain answer → continue → answer; a focused button or select
  // already handles Enter/Space itself.
  if (e.repeat || e.target.tagName === "BUTTON" || e.target.tagName === "SELECT") return;
  keyHandler?.(e);
});
const keys = { set: (fn) => { keyHandler = fn; } };

// ---------- background ----------

function setWater(depth) {
  water.style.background = `linear-gradient(180deg, ${waterColour(depth)} 0%, ${waterColour(depth + 400)} 100%)`;
  const { creature } = zoneAt(depth);
  if (creature !== currentCreature) {
    currentCreature = creature;
    water.replaceChildren(ocean(creature));
  }
}

// ---------- persistence ----------

// Not awaited: with the persistent cache the write lands in IndexedDB at once and
// the promise only settles when the server confirms, which never happens offline.
function persist() {
  saveProgress(user.uid, progress).catch((err) => {
    console.error("save failed", err);
    toast("Tallennus epäonnistui.");
  });
}

function toast(text) {
  const t = h("div", { class: "toast" }, text);
  document.body.append(t);
  setTimeout(() => t.remove(), 3500);
}

// ---------- screens ----------

function title() {
  return h("h1", { class: "logo", "data-text": "AIVOSUKELLUS" }, "AIVOSUKELLUS");
}

function showLogin(error) {
  keys.set(null);
  setWater(0);
  mount(app,
    h("section", { class: "panel center hero" },
      title(),
      h("p", { class: "tagline" }, "Psykologian kertausta — mitä paremmin osaat, sitä syvemmälle sukellat."),
      h("div", { class: "hero-sprites" }, sprite("krill", 5), sprite("jelly", 5), sprite("angler", 5)),
      h("button", { class: "btn primary big", onclick: doSignIn }, "Kirjaudu Google-tilillä"),
      error ? h("p", { class: "warn" }, error) : null,
    ),
  );
}

async function doSignIn() {
  try {
    await signIn();
  } catch (err) {
    if (err.code === "auth/popup-closed-by-user" || err.code === "auth/cancelled-popup-request") return;
    if (err.code === "auth/popup-blocked") return showLogin("Selain esti kirjautumisikkunan. Salli ponnahdusikkunat tälle sivulle ja yritä uudelleen.");
    // A refusal by the allowlist blocking function surfaces as an auth error mentioning it.
    const refused = /BLOCKING_FUNCTION|allowlist|permission-denied|pääsyä/i.test(`${err.code} ${err.message}`);
    showLogin(refused ? "Tällä Google-tilillä ei ole pääsyä. Kirjaudu tilillä, jolle pääsy on annettu." : `Kirjautuminen epäonnistui (${err.code ?? err.message}).`);
  }
}

function showDenied() {
  keys.set(null);
  mount(app,
    h("section", { class: "panel center" },
      title(),
      h("p", { class: "warn" }, `Tilillä ${user.email} ei ole pääsyä.`),
      h("button", { class: "btn", onclick: logOut }, "Kirjaudu ulos"),
    ),
  );
}

function enabledTopics() {
  const off = new Set(progress.disabledTopics);
  return new Set(bank.topics.map((t) => t.id).filter((id) => !off.has(id)));
}

function showHome() {
  keys.set((e) => { if (e.key === "Enter") showDive(); });
  setWater(progress.dive.depth);
  const diving = progress.dive.answered > 0;
  const zone = zoneAt(progress.dive.depth);
  const enabled = enabledTopics().size;
  mount(app,
    h("section", { class: "panel center hero" },
      title(),
      h("p", { class: "tagline" }, diving ? `Sukellus kesken: ${formatDepth(progress.dive.depth)} · ${zone.name}` : "Olet pinnalla. Valmiina sukellukseen?"),
      h("button", { class: "btn primary big", onclick: showDive, disabled: enabled === 0 }, diving ? "Jatka sukellusta" : "Sukella!"),
      enabled === 0 ? h("p", { class: "warn" }, "Valitse ensin vähintään yksi aihe.") : null,
      h("div", { class: "row wrap" },
        h("button", { class: "btn", onclick: showTopics }, `Aiheet (${enabled}/${bank.topics.length})`),
        h("button", { class: "btn", onclick: showStats }, "Edistyminen"),
      ),
      h("dl", { class: "records" },
        h("div", {}, h("dt", {}, "Syvin sukellus"), h("dd", {}, formatDepth(progress.best.depth))),
        h("div", {}, h("dt", {}, "Pisin putki"), h("dd", {}, String(progress.best.streak))),
        h("div", {}, h("dt", {}, "Vastauksia"), h("dd", {}, String(progress.totals.answered))),
      ),
      h("p", { class: "fine" }, user.email, " · ", h("a", { href: "#", onclick: (e) => { e.preventDefault(); logOut(); } }, "kirjaudu ulos")),
    ),
  );
}

/** Topics grouped under their picker heading, in bank order. */
function topicParts() {
  const parts = new Map();
  for (const t of bank.topics) {
    const part = t.part ?? "";
    if (!parts.has(part)) parts.set(part, []);
    parts.get(part).push(t);
  }
  return [...parts];
}

function showTopics() {
  keys.set((e) => { if (e.key === "Escape") showHome(); });
  const off = new Set(progress.disabledTopics);
  const save = () => {
    progress = { ...progress, disabledTopics: [...off] };
    persist();
  };
  const row = (t) => {
    const box = h("input", { type: "checkbox", checked: !off.has(t.id) });
    box.addEventListener("change", () => {
      if (box.checked) off.delete(t.id); else off.add(t.id);
      save();
    });
    return h("label", { class: "topic-row" }, box,
      h("span", {}, h("strong", {}, t.name), h("small", {}, t.description)));
  };
  const setAll = (ts, on) => {
    for (const t of ts) if (on) off.delete(t.id); else off.add(t.id);
    save();
    showTopics();
  };
  mount(app,
    h("section", { class: "panel" },
      h("h2", {}, "Aiheet"),
      h("p", { class: "hint" }, "Kysymyksiä tulee vain valituista aiheista. Vaikeimmat aiheet tulevat vastaan useimmin."),
      topicParts().map(([part, ts]) => [
        h("div", { class: "part-head" },
          h("h3", {}, part),
          h("span", {},
            h("button", { class: "btn small", onclick: () => setAll(ts, true) }, "Kaikki"),
            h("button", { class: "btn small", onclick: () => setAll(ts, false) }, "Ei mitään"))),
        h("div", { class: "topics" }, ts.map(row)),
      ]),
      h("div", { class: "row" }, h("button", { class: "btn primary", onclick: showHome }, "Valmis")),
    ),
  );
}

function weaknessLabel(t) {
  if (!t || t.answered < 3) return ["Ei vielä tietoa", ""];
  if (t.weakness > 0.55) return ["Vaikea", "hard"];
  if (t.weakness > 0.3) return ["Harjoittelua vaativa", "mid"];
  return ["Hallussa", "good"];
}

function showStats() {
  keys.set((e) => { if (e.key === "Escape") showHome(); });
  let confirmReset = false;
  const resetBtn = h("button", { class: "btn small danger", onclick: () => {
    if (!confirmReset) { confirmReset = true; resetBtn.textContent = "Varmasti? Kaikki edistyminen nollataan"; return; }
    progress = emptyProgress();
    persist();
    showHome();
  } }, "Nollaa edistyminen");

  const statRow = (t) => {
    const total = bank.questions.filter((q) => q.topic === t.id).length;
    const seen = bank.questions.filter((q) => q.topic === t.id && progress.cards[q.id]?.seen > 0).length;
    const m = mastery(progress, bank.questions, t.id);
    const [label, cls] = weaknessLabel(progress.topics[t.id]);
    return h("div", { class: "stat-row" },
      h("div", { class: "stat-head" }, h("strong", {}, t.name), h("span", { class: `pill ${cls}` }, label)),
      h("div", { class: "bar", title: `${Math.round(m * 100)} % opittu` }, h("span", { style: `width:${m * 100}%` })),
      h("small", {}, `${seen}/${total} kysymystä nähty · ${Math.round(m * 100)} % opittu`),
    );
  };
  const pct = progress.totals.answered ? Math.round((100 * progress.totals.right) / progress.totals.answered) : 0;
  mount(app,
    h("section", { class: "panel" },
      h("h2", {}, "Edistyminen"),
      h("p", { class: "hint" }, `${progress.totals.answered} vastausta, ${pct} % oikein. "Opittu" = vastattu oikein kahdesti peräkkäin, ja kertaus siirtyy päivien päähän.`),
      topicParts().map(([part, ts]) => [h("h3", {}, part), h("div", { class: "stats" }, ts.map(statRow))]),
      h("div", { class: "row spread" }, resetBtn, h("button", { class: "btn primary", onclick: showHome }, "Takaisin")),
    ),
  );
}

// ---------- the dive ----------

function hud(onSurface) {
  const zone = zoneAt(progress.dive.depth);
  const streak = progress.dive.streak;
  return h("header", { class: "hud" },
    h("div", { class: "depth" }, h("small", {}, "SYVYYS"), h("strong", {}, formatDepth(progress.dive.depth))),
    h("div", { class: "zone" }, h("small", {}, "VYÖHYKE"), h("span", {}, zone.name)),
    h("div", { class: `streak ${streak >= 3 ? "hot" : ""}` }, h("small", {}, "PUTKI"), h("span", {}, `${streak} · ×${multiplier(streak).toFixed(1)}`)),
    h("button", { class: "btn small", onclick: onSurface }, "Nouse pintaan"),
  );
}

function showDive() {
  const next = nextQuestion(progress, bank.questions, { enabledTopics: enabledTopics(), recent, now: Date.now() });
  if (!next) return showHome();
  const q = next.question;
  recent = [...recent.slice(-10), q.id];
  setWater(progress.dive.depth);

  const topic = bank.topics.find((t) => t.id === q.topic);
  const feedback = h("div", { class: "feedback-slot" });
  let state = null; // { grade, review, graded } once answered
  let committed = false;
  let celebrated = false; // the Fireball award at most once per question

  const card = renderQuestion(q, { keys }, (grade, review, isOverride) => {
    // A grading reply can arrive after the student has left this question.
    if (!card.isConnected || committed) return;
    // `graded`: false when the student set the grade herself (self-assessment or override).
    state = { grade, review: isOverride ? state.review : review, graded: !isOverride };
    showFeedback();
  });

  function showFeedback() {
    const { grade } = state;
    const pending = grade == null; // waiting for self-assessment
    const preview = pending ? null : recordAnswer(progress, q, grade, Date.now());
    const verdict = pending ? ["Arvioi itse", "mid"] : grade === RIGHT ? ["Oikein!", "good"] : grade === PARTIAL ? ["Osittain oikein", "mid"] : ["Väärin", "hard"];
    const cont = h("button", { class: "btn primary big", onclick: commit, disabled: pending }, "Jatka ▼");
    mount(feedback,
      h("section", { class: `panel feedback ${verdict[1]}` },
        h("div", { class: "verdict" },
          h("span", {}, verdict[0]),
          preview?.meters ? h("span", { class: "meters" }, `+${preview.meters} m`) : null),
        state.review,
        h("p", { class: "explanation" }, q.explanation),
        h("p", { class: "sources" }, "Lähde: ", q.sources.join("; ")),
        h("div", { class: "row" }, cont),
      ),
    );
    keys.set(pending ? null : (e) => { if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) commit(); });
    // A clicked answer button keeps focus in some browsers even once disabled,
    // and the key handler ignores keys aimed at buttons, so Enter would do
    // nothing. Not focusing "Jatka" instead: an Enter that just submitted the
    // answer would then also click it, skipping the feedback.
    if (!pending) document.activeElement?.blur();
    feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const reason = preview && !celebrated
      && fireballReason({ question: q, grade, graded: state.graded, before: progress.dive, after: preview.progress.dive });
    if (reason) celebrated = showFireball(reason);
  }

  function record() {
    if (committed || state?.grade == null) return false;
    committed = true;
    const before = zoneAt(progress.dive.depth);
    progress = recordAnswer(progress, q, state.grade, Date.now()).progress;
    persist();
    const after = zoneAt(progress.dive.depth);
    if (after !== before) toast(`Saavuit: ${after.name} (${formatDepth(after.from)})`);
    return true;
  }

  function commit() {
    if (record()) showDive();
  }

  function surfaceNow() {
    record(); // an answered question still counts
    committed = true;
    progress = surface(progress);
    persist();
    showHome();
  }

  mount(app,
    hud(surfaceNow),
    h("p", { class: "topic-line" }, topic?.name ?? "", next.mode === "new" ? h("span", { class: "tag new" }, "UUSI") : null),
    card,
    feedback,
  );
  window.scrollTo({ top: 0 });
}

// ---------- boot ----------

async function start(u) {
  user = u;
  mount(app, h("p", { class: "loading" }, "Ladataan kysymyksiä…"));
  try {
    if (!(await hasAccess(u))) return showDenied();
    const [b, p] = await Promise.all([loadBank(), loadProgress(u.uid)]);
    bank = b;
    progress = normalize(p);
    showHome();
  } catch (err) {
    console.error(err);
    mount(app, h("section", { class: "panel center" }, title(),
      h("p", { class: "warn" }, `Lataus epäonnistui: ${err.code ?? err.message}`),
      h("div", { class: "row" }, h("button", { class: "btn", onclick: () => start(u) }, "Yritä uudelleen"), h("button", { class: "btn", onclick: logOut }, "Kirjaudu ulos"))));
  }
}

listenForSecret();

watchUser((u) => {
  if (u) start(u);
  else {
    user = null;
    showLogin();
  }
});
