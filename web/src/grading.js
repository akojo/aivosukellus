// Calling the grader from the browser: retries over a flaky connection, and
// why it failed when the student has to grade herself after all.

// The Functions SDK appends the HTTP status to the message of an error built
// from a response ("Arvioija ei vastaa. [503]"). When fetch itself fails it
// uses status 0: "internal [0]".
const HTTP_STATUS = / \[(\d+)\]$/;

/**
 * True when the browser got no usable response. Usually the connection dropped,
 * either before the request arrived or while the answer was being graded (the
 * grader may then already have run). A platform error without CORS headers looks
 * the same, so this is not proof that the function never ran.
 */
export function isConnectionError(err) {
  return err?.code === "functions/internal" && HTTP_STATUS.exec(err.message ?? "")?.[1] === "0";
}

/**
 * Calls `call` again after each delay while it fails with a connection error.
 * Anything else (a timeout, an error the grader reported) is thrown at once:
 * retrying those would only make the student wait longer for the same result.
 * A retry may grade the same answer twice; that costs one more call and quota
 * unit, which is cheaper than making the grader idempotent.
 */
export async function withRetries(call, { delays = [1500, 4000], sleep = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await call();
    } catch (err) {
      if (attempt >= delays.length || !isConnectionError(err)) throw err;
      await sleep(delays[attempt]);
    }
  }
}

// Fixed lines rather than the error's own message: the framework and the SDK
// produce English ("INTERNAL", "Response is not valid JSON object.").
const REASONS = {
  "functions/deadline-exceeded": "Arvioija ei vastannut ajoissa.",
  "functions/unavailable": "Arvioija ei vastaa.",
  "functions/resource-exhausted": "Arvioija on ruuhkautunut tai päivän arviointikiintiö on täynnä.",
  // Only allowlisted accounts can sign in, so this is a token that could not be
  // refreshed over a bad connection, not a student without access.
  "functions/permission-denied": "Kirjautumista ei saatu vahvistettua.",
  "functions/unauthenticated": "Kirjautumista ei saatu vahvistettua.",
};

/** One line for the student on why the answer was not graded automatically. */
export function failureReason(err) {
  if (isConnectionError(err)) return "Yhteys arvioijaan katkesi.";
  return REASONS[err?.code] ?? "Automaattinen arviointi ei nyt onnistunut.";
}
