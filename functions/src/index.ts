import Anthropic from "@anthropic-ai/sdk";
import { initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { logger, setGlobalOptions } from "firebase-functions/v2";
import { HttpsError, onCall, type CallableRequest } from "firebase-functions/v2/https";
import {
  beforeUserCreated,
  beforeUserSignedIn,
  HttpsError as IdentityError,
  type AuthBlockingEvent,
} from "firebase-functions/v2/identity";
import { defineSecret, defineString } from "firebase-functions/params";
import { questionsById, questions, topics } from "./content/bank.js";
import { grade, RefusedError } from "./grade.js";

initializeApp();
setGlobalOptions({ region: "europe-north1", maxInstances: 2 });

// The only accounts that may sign in: a comma-separated list in functions/.env.
// Changing it needs a redeploy of the functions (`firebase deploy --only functions`).
const allowedEmails = defineString("ALLOWED_EMAILS");
const anthropicKey = defineSecret("ANTHROPIC_API_KEY");

// Caps LLM spend if the app misbehaves (e.g. a retry loop). A typical grading costs
// about $0.0003; even 300 worst-case gradings stay under $1 a day.
const DAILY_GRADING_LIMIT = 300;
const MAX_ANSWER_CHARS = 2000;

function isAllowed(event: AuthBlockingEvent): boolean {
  const email = event.data?.email?.toLowerCase();
  // Google always verifies the address it hands over; the check keeps an
  // unverified email/password account with the same address out.
  if (!email || !event.data?.emailVerified) return false;
  return allowedEmails.value().split(",").some((a) => a.trim().toLowerCase() === email);
}

export const allowlistOnCreate = beforeUserCreated((event) => {
  if (!isAllowed(event)) {
    logger.warn("sign-up refused", { email: event.data?.email });
    throw new IdentityError("permission-denied", "Tällä tilillä ei ole pääsyä.");
  }
});

export const allowlistOnSignIn = beforeUserSignedIn((event) => {
  if (!isAllowed(event)) {
    logger.warn("sign-in refused", { email: event.data?.email });
    throw new IdentityError("permission-denied", "Tällä tilillä ei ole pääsyä.");
  }
  // Read by firestore.rules and requireAccess(). A custom claim, not a session
  // claim, so it survives the hourly ID-token refresh. It also survives removal
  // from the allowlist until the user is deleted (see README).
  return { customClaims: { quizAccess: true } };
});

function requireAccess(req: CallableRequest): string {
  if (!req.auth || req.auth.token.quizAccess !== true) {
    throw new HttpsError("permission-denied", "Ei pääsyä.");
  }
  return req.auth.uid;
}

export const getBank = onCall((req) => {
  requireAccess(req);
  return { topics, questions };
});

async function consumeGradingQuota(uid: string): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10);
  const ref = getFirestore().doc(`usage/${uid}/days/${day}`);
  return getFirestore().runTransaction(async (tx) => {
    const count = ((await tx.get(ref)).get("gradings") as number | undefined) ?? 0;
    if (count >= DAILY_GRADING_LIMIT) return false;
    tx.set(ref, { gradings: FieldValue.increment(1) }, { merge: true });
    return true;
  });
}

let client: Anthropic | undefined;

export const gradeAnswer = onCall(
  { secrets: [anthropicKey], timeoutSeconds: 60 },
  async (req) => {
    const uid = requireAccess(req);
    const { questionId, answer } = (req.data ?? {}) as { questionId?: unknown; answer?: unknown };
    if (typeof questionId !== "string" || typeof answer !== "string") {
      throw new HttpsError("invalid-argument", "questionId ja answer vaaditaan.");
    }
    const q = questionsById.get(questionId);
    if (!q || q.type !== "open") throw new HttpsError("not-found", "Tuntematon kysymys.");

    const text = answer.trim().slice(0, MAX_ANSWER_CHARS);
    if (text.length === 0) {
      return { arvio: "vaarin", palaute: "Et kirjoittanut vastausta.", puuttuvat: q.keyPoints };
    }
    if (!(await consumeGradingQuota(uid))) {
      throw new HttpsError("resource-exhausted", "Päivän arviointikiintiö on täynnä.");
    }

    // Short timeout and one retry: the SDK defaults (10 min, 2 retries) outlive the
    // 60 s function deadline, and the client falls back to self-assessment anyway.
    client ??= new Anthropic({ apiKey: anthropicKey.value(), timeout: 25_000, maxRetries: 1 });
    try {
      return await grade(client, q, text);
    } catch (err) {
      // The client falls back to self-assessment on any of these.
      if (err instanceof RefusedError) throw new HttpsError("failed-precondition", "Arviointi ei onnistunut.");
      if (err instanceof Anthropic.RateLimitError) throw new HttpsError("resource-exhausted", "Arvioija on ruuhkautunut.");
      if (err instanceof Anthropic.APIError) {
        logger.error("grading API error", { status: err.status, message: err.message });
        throw new HttpsError("unavailable", "Arvioija ei vastaa.");
      }
      logger.error("grading failed", err);
      throw new HttpsError("internal", "Arviointi epäonnistui.");
    }
  },
);
