import { initializeApp } from "firebase/app";
import {
  connectAuthEmulator, getAuth, GoogleAuthProvider, onAuthStateChanged,
  signInWithCredential, signInWithPopup, signOut,
} from "firebase/auth";
import { connectFirestoreEmulator, doc, getDoc, initializeFirestore, persistentLocalCache, setDoc } from "firebase/firestore";
import { connectFunctionsEmulator, getFunctions, httpsCallable } from "firebase/functions";
import { withRetries } from "./grading.js";

const REGION = "europe-north1";
const local = ["localhost", "127.0.0.1"].includes(location.hostname);

// Firebase Hosting (and its emulator) serves the project's web config here, so
// no project id or API key is baked into the build.
const config = await (await fetch("/__/firebase/init.json")).json();
const app = initializeApp(config);

export const auth = getAuth(app);
const db = initializeFirestore(app, { localCache: persistentLocalCache() });
const functions = getFunctions(app, REGION);

if (local) {
  connectAuthEmulator(auth, `http://${location.hostname}:9098`, { disableWarnings: true });
  connectFirestoreEmulator(db, location.hostname, 8080);
  connectFunctionsEmulator(functions, location.hostname, 5001);
  // For scripted UI tests: signs in a fake Google account without the popup.
  // Only the Auth emulator accepts these unsigned tokens.
  window.devSignIn = (email) =>
    signInWithCredential(auth, GoogleAuthProvider.credential(JSON.stringify({ sub: `dev-${email}`, email, email_verified: true })));
}

export function watchUser(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function signIn() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  await signInWithPopup(auth, provider);
}

export function logOut() {
  localStorage.removeItem(BANK_KEY);
  return signOut(auth);
}

/** True when the signed-in user's token carries the allowlist claim. */
export async function hasAccess(user) {
  const token = await user.getIdTokenResult();
  return token.claims.quizAccess === true;
}

const progressRef = (uid) => doc(db, "users", uid, "progress", "main");

export async function loadProgress(uid) {
  const snap = await getDoc(progressRef(uid));
  return snap.exists() ? snap.data() : null;
}

export function saveProgress(uid, data) {
  return setDoc(progressRef(uid), data);
}

const getBankFn = httpsCallable(functions, "getBank");
const gradeFn = httpsCallable(functions, "gradeAnswer", { timeout: 60_000 });

const BANK_KEY = "aivosukellus-bank";

/** The question bank, from the server, with the last copy as a fallback when offline. */
export async function loadBank() {
  try {
    const { data } = await getBankFn();
    localStorage.setItem(BANK_KEY, JSON.stringify(data));
    return data;
  } catch (err) {
    const offline = ["functions/unavailable", "functions/deadline-exceeded", "functions/internal"].includes(err.code);
    const cached = offline && localStorage.getItem(BANK_KEY);
    if (cached) return JSON.parse(cached);
    throw err;
  }
}

export async function gradeOpenAnswer(questionId, answer) {
  const { data } = await withRetries(() => gradeFn({ questionId, answer }));
  return data;
}
