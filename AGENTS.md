# Working on Aivosukellus

Read [README.md](README.md) first: it describes the app, the question bank, the
sources and their licence, and the development commands. This file adds the
rules for working in the repo.

## Running things

Every tool runs in the devcontainer. From the host:

```sh
devcontainer up --workspace-folder .
devcontainer exec --workspace-folder . npm --prefix functions test   # builds functions, checks the bank
devcontainer exec --workspace-folder . npm --prefix web test         # scheduler, grading and zone tests
```

Don't install Node or other tools on the host to work around this. The web tests
don't cover the question screens (`web/src/quiz.js`): they need a DOM, and the
project has no DOM test library. A change there is checked by hand in the app.

## Commits

- Commit straight to `main`; the history is linear and there is no review flow.
  Push only when asked.
- Stage files by name, never with `git add -A` or `git add .`.
- The message explains why the change was made, not what the diff shows.

## Question content

Writing or changing questions follows [docs/writing-questions.md](docs/writing-questions.md):
which sources a fact may come from, the idea tags and their coverage rule, and
what makes a good question of each type.

Everything shown in a question is shuffled each time it is shown: multiple-choice
options, ordering items (never dealt in the correct order) and both columns of a
match. Keep it that way in any new renderer, or the student learns answers by
their position instead of their content.
