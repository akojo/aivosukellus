import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:net";
import { initializeApp } from "firebase/app";
import { connectFunctionsEmulator, getFunctions, httpsCallable } from "firebase/functions";
import { failureReason, isConnectionError, withRetries } from "./grading.js";

// What the Functions SDK throws: a failed fetch, its own timeout, and errors the
// grader sent back, each response's message suffixed with its HTTP status.
const dropped = () => Object.assign(new Error("internal [0]"), { code: "functions/internal" });
const timedOut = () => Object.assign(new Error("deadline-exceeded"), { code: "functions/deadline-exceeded" });
const fromGrader = (code, message, status) => Object.assign(new Error(`${message} [${status}]`), { code: `functions/${code}` });

function failingTimes(n, errorOf, result = "graded") {
  let calls = 0;
  const call = async () => {
    calls++;
    if (calls <= n) throw errorOf();
    return result;
  };
  return { call, calls: () => calls };
}

const noWait = { delays: [1500, 4000], sleep: async () => {} };

test("a dropped connection is retried, after each delay in turn, until the grader answers", async () => {
  const waits = [];
  const grader = failingTimes(2, dropped);
  assert.equal(await withRetries(grader.call, { delays: [1500, 4000], sleep: async (ms) => { waits.push(ms); } }), "graded");
  assert.equal(grader.calls(), 3);
  assert.deepEqual(waits, [1500, 4000]);
});

test("the Functions SDK's own error for an unreachable function counts as a dropped connection", async () => {
  // A port nobody listens on: the SDK's fetch fails as it would offline.
  const port = await new Promise((resolve) => {
    const server = createServer().listen(0, "127.0.0.1", () => { const { port } = server.address(); server.close(() => resolve(port)); });
  });
  const functions = getFunctions(initializeApp({ projectId: "demo-test", apiKey: "test", appId: "test" }, "sdk-check"), "europe-north1");
  connectFunctionsEmulator(functions, "127.0.0.1", port);
  const err = await httpsCallable(functions, "gradeAnswer", { timeout: 5000 })({}).then(() => null, (e) => e);
  assert.ok(isConnectionError(err), `not recognised: ${err?.code} ${err?.message}`);
});

test("a connection that stays down gives up after the retries", async () => {
  const grader = failingTimes(Infinity, dropped);
  await assert.rejects(withRetries(grader.call, noWait), { code: "functions/internal" });
  assert.equal(grader.calls(), 3);
});

test("an error from the grader itself is not retried", async () => {
  for (const err of [() => fromGrader("internal", "Arviointi epäonnistui.", 500), () => fromGrader("unavailable", "Arvioija ei vastaa.", 503), timedOut]) {
    const grader = failingTimes(1, err);
    await assert.rejects(withRetries(grader.call, noWait));
    assert.equal(grader.calls(), 1);
  }
});

test("the student is told in Finnish whether the connection or the grader failed", () => {
  assert.equal(failureReason(dropped()), "Yhteys arvioijaan katkesi.");
  assert.equal(failureReason(timedOut()), "Arvioija ei vastannut ajoissa.");
  assert.equal(failureReason(fromGrader("unavailable", "Arvioija ei vastaa.", 503)), "Arvioija ei vastaa.");
  assert.equal(failureReason(fromGrader("resource-exhausted", "Päivän arviointikiintiö on täynnä.", 429)), "Arvioija on ruuhkautunut tai päivän arviointikiintiö on täynnä.");
  // A token that could not be refreshed, not a student without access.
  assert.equal(failureReason(fromGrader("permission-denied", "Ei pääsyä.", 403)), "Kirjautumista ei saatu vahvistettua.");
  // The framework's English for an unexpected server error never reaches the student.
  assert.equal(failureReason(fromGrader("internal", "INTERNAL", 500)), "Automaattinen arviointi ei nyt onnistunut.");
  assert.equal(failureReason(new TypeError("x is undefined")), "Automaattinen arviointi ei nyt onnistunut.");
});
