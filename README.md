# Aivosukellus

A never-ending, Finnish-language revision quiz for an introductory psychology course
(nervous system, brain imaging, vision, hearing and touch, perception theories,
study techniques). Deep-sea dive theme: right answers sink you deeper.

- **web/**: the single-page app (Vite, plain JavaScript, no framework).
- **functions/**: Firebase Cloud Functions (TypeScript): the sign-in allowlist, the
  question bank endpoint and LLM grading of open answers.
- **functions/src/content/**: the question bank, one file per topic, typed by `types.ts`.

## How it works

**Access.** Google sign-in through Firebase Authentication. Two blocking functions
(`allowlistOnCreate`, `allowlistOnSignIn`) refuse every account whose verified
address is not in `ALLOWED_EMAILS` (`functions/.env`), and give allowed users
a `quizAccess` custom claim. Firestore rules and both callables require that claim,
so an account without it can read nothing even if the blocking functions were
ever missing. The question bank is not in the static bundle; it is served by the
`getBank` callable to signed-in, allowed users only.

**Scheduling** (`web/src/srs.js`). Each question is a card with an Anki-style
lifecycle: learning steps of 1 and 10 minutes, graduation to a 1-day interval after
two right answers in a row, then intervals growing by the card's ease. A wrong
answer sends the card back to the first step. Due cards come first;
otherwise a new card is introduced, from the weakest topic most often (each
topic carries a weakness score, a moving average of misses). There is no cap on
cards in learning, so the student never cycles a handful of cards while waiting
for their next step. Once every card has been seen, the quiz practises ahead
forever, weighting weak topics, low-ease cards and cards not seen for a while,
and nearly never repeating one answered in the last few minutes. Questions that
share an idea are kept apart: a due or new question on an idea met in the last
10 minutes waits while another due or new question can come instead, so the
next one on an idea is not answered from short-term memory or from the previous
one's wording. A due card's own earlier answers don't hold it back.

**Grading.** Multiple choice, true/false, ordering and matching are graded in the
browser; ordering and matching give partial credit. Open answers go to
`gradeAnswer`, which sends the question's rubric (key points and model answer)
with the answer to Claude Haiku 5.5 and returns oikein/osittain/väärin plus
feedback in Finnish. The student can overrule a grade she thinks is wrong, and
if grading fails she assesses herself against the model answer. Gradings are
capped at 300 per user per day; one costs about $0.0003.

**Content.** Questions come from the student's lecture notes
(`sources: ["Luentomuistiinpanot"]`) or from cited sources checked when the
question was written: OpenStax *Psychology 2e* and *Anatomy and Physiology 2e*,
peer-reviewed papers read via PubMed, and NCBI Bookshelf entries such as
StatPearls. The course books are Eysenck & Brysbaert, *Fundamentals of
Cognition* (3rd ed.) and Paavilainen, *Toimivat aivot*. Chapters the lecture
notes don't reach yet are the topics in the part "Täydentävät aiheet", to be
rewritten against the notes when they exist, keeping each id's meaning or
retiring the id. Each topic's `part` is its heading in the topic picker, where
the student can switch a whole part off. Ids key the stored progress: never
renumber or reuse one. `npm --prefix functions test` checks the bank is
well-formed.

**Ideas.** Every question lists the ideas it asks about, from
`functions/src/content/ideas.ts`. An idea is a group of closely related facts
learnt together, such as the whole visual pathway rather than each of its parts.
Each idea should be asked by at least two questions of different types, so the
student meets it from more than one direction and cannot answer from the look of
one familiar question. True/false questions don't count towards the two types,
and no new ones should be written: guessing gets half of them right. The bank
test enforces this.

**Licence of adapted content.** Questions citing OpenStax are adaptations of
[*Psychology 2e*](https://openstax.org/details/books/psychology-2e) (Spielman,
Jenkins & Lovett) and [*Anatomy and Physiology
2e*](https://openstax.org/details/books/anatomy-and-physiology-2e) (Betts et
al.), © OpenStax, licensed
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/); those
questions are shared under the same licence. OpenStax permits making
non-commercial study materials such as practice questions with AI tools
([policy](https://help.openstax.org/s/article/Using-OpenStax-Content-with-AI-Tools)),
provided the AI service does not train on the content, but not training models
on it or building it into an AI product. Keep this quiz non-commercial.

## Development

Everything runs in the devcontainer, so nothing but Docker and the devcontainer
CLI is needed on the host. Create `functions/.env` from `functions/.env.example`
first. Then:

```sh
devcontainer up --workspace-folder .
devcontainer exec --workspace-folder . bash
```

Inside the container:

```sh
npm --prefix web test            # scheduler tests
npm --prefix functions test      # builds functions, checks the question bank
npm --prefix web run build
firebase emulators:start --project demo-aivosukellus   # UI http://localhost:4000, app http://localhost:5050
npm --prefix web run dev          # optional: live-reloading app on http://localhost:5173
node scripts/emulator-smoke.mjs   # with the emulators running: access control end to end
```

The emulators use the demo project `demo-aivosukellus`; sign in with any fake
Google account whose address is on the allowlist. To grade open answers locally,
put `ANTHROPIC_API_KEY=...` in `functions/.secret.local` (gitignored); without it,
grading falls back to self-assessment.

## Deploying

One-time setup with the Google account that will own the project:

1. In the container: `firebase login --no-localhost`.
2. Create the project and register a web app (the hosted page reads its config
   from `/__/firebase/init.json`, which needs one):
   ```sh
   firebase projects:create <project-id> --display-name Aivosukellus
   firebase use --add <project-id>      # alias: default
   firebase apps:create web aivosukellus
   firebase firestore:databases:create "(default)" --location europe-north1
   ```
3. In the Firebase console:
   - Upgrade to the **Blaze** plan (Cloud Functions require it; this usage stays
     within the free quota) and add a budget alert of a few euros.
   - **Authentication → Sign-in method**: enable **Google**.
   - **Authentication → Settings**: upgrade to **Firebase Authentication with
     Identity Platform** (required for blocking functions; free at this scale).
4. Anthropic API key: create one at https://platform.claude.com (prepaid
   credits, $5 is plenty; set a low monthly spend limit there), then
   `firebase functions:secrets:set ANTHROPIC_API_KEY`.
5. `firebase deploy`.

The app is then at `https://<project-id>.web.app`.

**Changing who can sign in:** the allowlist lives in `functions/.env`
(gitignored; `functions/.env.example` shows the format). Edit `ALLOWED_EMAILS`
and run `firebase deploy --only functions`. Removing an address stops new
sign-ins only: an existing session keeps its access claim, so also delete the
user under **Authentication → Users** in the console.
