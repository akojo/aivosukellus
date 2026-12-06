// End-to-end check of access control against running emulators
// (`firebase emulators:start --project demo-aivosukellus`). Run: node scripts/emulator-smoke.mjs
import assert from "node:assert/strict";

const PROJECT = "demo-aivosukellus";
const AUTH = "http://127.0.0.1:9098/identitytoolkit.googleapis.com/v1";
const FN = `http://127.0.0.1:5001/${PROJECT}/europe-north1`;
const FS = `http://127.0.0.1:8080/v1/projects/${PROJECT}/databases/(default)/documents`;

import { readFileSync } from "node:fs";

// The first allowlisted address from functions/.env (gitignored; see functions/.env.example).
const env = readFileSync(new URL("../functions/.env", import.meta.url), "utf8");
const listed = /^ALLOWED_EMAILS=["']?([^,"'\n]+)/m.exec(env);
if (!listed) throw new Error("functions/.env has no ALLOWED_EMAILS line; copy functions/.env.example");
const ALLOWED = listed[1].trim();
const STRANGER = "stranger@example.com";

async function googleSignIn(email) {
  const idToken = JSON.stringify({ sub: `google-${email}`, email, email_verified: true });
  const res = await fetch(`${AUTH}/accounts:signInWithIdp?key=fake`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      postBody: `id_token=${encodeURIComponent(idToken)}&providerId=google.com`,
      requestUri: "http://localhost",
      returnSecureToken: true,
    }),
  });
  return { status: res.status, body: await res.json() };
}

const claims = (jwt) => JSON.parse(Buffer.from(jwt.split(".")[1], "base64url").toString());

async function call(name, token, data = {}) {
  const res = await fetch(`${FN}/${name}`, {
    method: "POST",
    headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ data }),
  });
  return { status: res.status, body: await res.json() };
}

async function writeDoc(path, token) {
  const res = await fetch(`${FS}/${path}`, {
    method: "PATCH",
    headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
    body: JSON.stringify({ fields: { v: { integerValue: "1" } } }),
  });
  return res.status;
}

// 1. An account not on the allowlist cannot sign in at all.
const stranger = await googleSignIn(STRANGER);
assert.notEqual(stranger.status, 200, "stranger was let in");
// A refusal, not a crash of the blocking function (which also fails closed, but hides bugs).
assert.match(stranger.body.error?.message ?? "", /PERMISSION_DENIED|pääsyä/, stranger.body.error?.message);
console.log("✔ stranger refused:", stranger.body.error?.message?.slice(0, 80));

// 2. An allowed account signs in and its token carries the access claim.
const me = await googleSignIn(ALLOWED);
assert.equal(me.status, 200, JSON.stringify(me.body));
const token = me.body.idToken;
assert.equal(claims(token).quizAccess, true, "no quizAccess claim");
const uid = claims(token).user_id;
console.log("✔ allowed user signed in with quizAccess claim");

// 2b. The claim survives the hourly token refresh.
const refreshed = await fetch(`http://127.0.0.1:9098/securetoken.googleapis.com/v1/token?key=fake`, {
  method: "POST",
  headers: { "content-type": "application/x-www-form-urlencoded" },
  body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(me.body.refreshToken)}`,
}).then((r) => r.json());
assert.equal(claims(refreshed.id_token).quizAccess, true, "claim lost on refresh");
console.log("✔ claim survives token refresh");

// 3. The bank is served to her, and to nobody without a token.
const bank = await call("getBank", token);
assert.equal(bank.status, 200);
assert.ok(bank.body.result.questions.length > 100);
console.log(`✔ getBank: ${bank.body.result.questions.length} questions, ${bank.body.result.topics.length} topics`);
assert.equal((await call("getBank", null)).status, 403);
console.log("✔ getBank without a token refused");

// 4. Firestore: own progress writable, anyone else's and server-only docs not.
assert.equal(await writeDoc(`users/${uid}/progress/smoke-test`, token), 200); // not "main": that is real progress
assert.equal(await writeDoc(`users/someone-else/progress/main`, token), 403);
assert.equal(await writeDoc(`usage/${uid}/days/2099-01-01`, token), 403);
console.log("✔ firestore rules: own progress only");

// 5. Grading validates its input and reports failure in a way the client can fall back from.
assert.equal((await call("gradeAnswer", token, { questionId: "opiskelu-01", answer: "x" })).status, 404);
const open = bank.body.result.questions.find((q) => q.type === "open");
const empty = await call("gradeAnswer", token, { questionId: open.id, answer: "   " });
assert.equal(empty.body.result.arvio, "vaarin");
const graded = await call("gradeAnswer", token, { questionId: open.id, answer: "Testivastaus." });
console.log(`✔ gradeAnswer reachable: HTTP ${graded.status} ${JSON.stringify(graded.body).slice(0, 160)}`);
