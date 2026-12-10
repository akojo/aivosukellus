// Content lint: every question in the bank must be answerable as the client renders it.

import { test } from "node:test";
import assert from "node:assert/strict";
import { questions, topics } from "../content/bank.js";
import { ideas, type Idea } from "../content/ideas.js";

test("question ids are unique and prefixed with their topic", () => {
  const seen = new Set<string>();
  for (const q of questions) {
    assert.ok(!seen.has(q.id), `duplicate id ${q.id}`);
    seen.add(q.id);
    assert.ok(q.id.startsWith(`${q.topic}-`), `${q.id} is not in topic ${q.topic}`);
  }
});

test("every topic has questions and every question a known topic", () => {
  const ids = new Set(topics.map((t) => t.id));
  for (const q of questions) assert.ok(ids.has(q.topic), `${q.id}: unknown topic`);
  for (const t of topics) assert.ok(questions.some((q) => q.topic === t.id), `topic ${t.id} has no questions`);
});

test("every question has a prompt, an explanation and a source", () => {
  for (const q of questions) {
    assert.ok(q.prompt.trim(), `${q.id}: empty prompt`);
    assert.ok(q.explanation.trim(), `${q.id}: empty explanation`);
    assert.ok(q.sources.length > 0 && q.sources.every((s) => s.trim()), `${q.id}: missing source`);
  }
});

test("the right option cannot be picked by its length", () => {
  const mc = questions.filter((q) => q.type === "mc");
  const lengths = (q: (typeof mc)[number]) => {
    const right = q.options[q.correct].length;
    const longestWrong = Math.max(...q.options.filter((_, i) => i !== q.correct).map((o) => o.length));
    return { right, longestWrong };
  };
  // With four options the right one is the longest about a quarter of the time by chance.
  const longest = mc.filter((q) => { const l = lengths(q); return l.right > l.longestWrong; });
  assert.ok(longest.length / mc.length <= 0.35, `right option longest in ${longest.length}/${mc.length}: ${longest.map((q) => q.id).join(", ")}`);
  for (const q of mc) {
    const l = lengths(q);
    assert.ok(l.right <= 1.5 * l.longestWrong, `${q.id}: right option stands out by length (${l.right} vs ${l.longestWrong})`);
  }
});

test("choice, order and match questions have exactly one way to be right", () => {
  for (const q of questions) {
    if (q.type === "mc") {
      assert.ok(q.options.length >= 3, `${q.id}: too few options`);
      assert.equal(new Set(q.options).size, q.options.length, `${q.id}: duplicate options`);
      assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length, `${q.id}: correct out of range`);
    }
    if (q.type === "order") {
      assert.ok(q.items.length >= 3, `${q.id}: too few items`);
      assert.equal(new Set(q.items).size, q.items.length, `${q.id}: duplicate items`);
    }
    if (q.type === "match") {
      assert.ok(q.pairs.length >= 2 && q.pairs.length <= 6, `${q.id}: pair count`);
      assert.equal(new Set(q.pairs.map((p) => p[0])).size, q.pairs.length, `${q.id}: duplicate left`);
      assert.equal(new Set(q.pairs.map((p) => p[1])).size, q.pairs.length, `${q.id}: duplicate right`);
    }
    if (q.type === "open") {
      assert.ok(q.keyPoints.length >= 1 && q.keyPoints.length <= 5, `${q.id}: key points`);
      assert.ok(q.modelAnswer.trim(), `${q.id}: empty model answer`);
    }
  }
});

test("every question names its ideas and every idea is asked", () => {
  const asked = new Set<Idea>();
  for (const q of questions) {
    assert.ok(q.ideas.length > 0, `${q.id}: no ideas`);
    assert.equal(new Set(q.ideas).size, q.ideas.length, `${q.id}: duplicate idea`);
    q.ideas.forEach((i) => asked.add(i));
  }
  const unasked = (Object.keys(ideas) as Idea[]).filter((i) => !asked.has(i));
  assert.deepEqual(unasked, [], "ideas no question asks about: remove them from ideas.ts");
});

// Ideas still asked by fewer than two question types, true/false not counted: a
// guess gets half of those right, so they show little of what the student knows.
// Close a gap by writing a question of another type, then delete the idea from
// this list; an idea that newly falls short fails the test instead of joining it.
const KNOWN_GAPS = new Set<Idea>([
  "aistimisen ja havaitsemisen ero",
  "aivo-selkäydinneste",
  "aivoalueiden eriaikainen kypsyminen ja myelinaatio",
  "aivokuoren kerrosten muodostuminen",
  "aivokuoren rakenne",
  "ajattelun lukkiutuminen ja funktionaalinen kiintyminen",
  "aktivaatio–synteesiteoria",
  "aktivaation korrelatiivisuus kuvantamistutkimuksissa",
  "automatisoituminen",
  "Chomskyn kielen omaksumisen teoria",
  "dikoottinen kuuntelu ja cocktailkutsuilmiö",
  "Ebbinghausin unohtamiskäyrä",
  "ennustava koodaus",
  "fNIRS",
  "gliasolu",
  "hahmontunnistuksen teoriat",
  "hermosolujen vaellus",
  "hippokampus",
  "hypotalamus",
  "jaettu tarkkaavaisuus",
  "Jennifer Aniston -solut",
  "kasvopalautehypoteesi",
  "kemiallinen synapsi",
  "kielellinen determinismi",
  "kielen kehitys",
  "kielen rakenneyksiköt",
  "kielen tunnusmerkit",
  "kognitio",
  "konvergenssi",
  "koodausspesifisyyden periaate",
  "kortikaalinen sokeus",
  "kriittinen kausi ja Genien tapaus",
  "käsittelyn tasot",
  "lepojännite",
  "lyhytkestoisen muistin kapasiteetti",
  "MEG",
  "muistin hajautuneisuus ja assosiatiivisuus",
  "narkolepsia",
  "palkkion ennustevirhe",
  "PET",
  "piirteiden yhdistämisteoria",
  "pikkuaivot",
  "pitkäkestoisen muistin järjestelmät",
  "populaatio- ja harva koodaus",
  "prefrontaalinen aivokuori",
  "rakenteelliset ja toiminnalliset kuvantamismenetelmät",
  "REM-unen lihasatonia ja sen häiriö",
  "retroaktiivinen interferenssi",
  "salamavalomuisti",
  "silminnäkijän varmuus",
  "taaksepäin työskentely",
  "tarkkaamattomuussokeus",
  "tarkkaavaisuuden neljä osa-aluetta",
  "tunneilmaisut ja kulttuuri",
  "tunteen ja mielialan ero",
  "tunteiden säätely",
  "tyvitumakkeet",
  "työmuistin heikentyminen häiriöissä",
  "unen säätely: vuorokausirytmi ja unipaine",
  "unen tehtävät",
  "unettomuus ja CBT-I",
  "uniapnea",
  "unissakävely",
  "univaiheet ja unisykli",
  "valkea aine ja aivokurkiainen",
  "valveillaolo ja tietoisuus sisällöistä",
  "verkkokalvon rakenne",
  "visuaalisen tietoisuuden valikoiva ja ei-valikoiva reitti",
  "vähähyötyiset opiskelutekniikat",
  "ydinjatkos",
]);

test("every idea is asked by at least two question types besides true/false", () => {
  const types = new Map<Idea, Set<string>>();
  for (const q of questions) {
    if (q.type === "tf") continue;
    for (const i of q.ideas) types.set(i, (types.get(i) ?? new Set()).add(q.type));
  }
  const short = (Object.keys(ideas) as Idea[]).filter((i) => (types.get(i)?.size ?? 0) < 2);
  assert.deepEqual(short.filter((i) => !KNOWN_GAPS.has(i)), [], "ideas asked by one question type only: add a question of another type");
  assert.deepEqual([...KNOWN_GAPS].filter((i) => !short.includes(i)), [], "ideas now asked by two types: remove them from KNOWN_GAPS");
});
