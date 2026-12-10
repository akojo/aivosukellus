# Writing questions

The question bank is in `functions/src/content/`: one file per topic, the schema
in `types.ts`, the ideas in `ideas.ts`. The audience is a first-year student on an
introductory university psychology course, revising for its exam in Finnish.

## Sources

Every fact in a question must come from one of these, and the question's
`sources` names where:

1. **The student's lecture notes**, cited as `"Luentomuistiinpanot"` (each topic
   file's `NOTES` constant). They are not in the repo; ask the owner for them.
   The owner keeps them as emails with slide images; extracting their text parts,
   one of them repeats the word "Käsinpiirrokset" hundreds of times as OCR noise.
   They cover the topics of the part "Luentomuistiinpanot", not the part
   "Täydentävät aiheet".
2. **The bank itself**: a fact already stated in another question's correct
   answer, explanation, model answer or key points, cited with that question's
   sources.
3. **OpenStax** [*Psychology 2e*](https://openstax.org/details/books/psychology-2e)
   and [*Anatomy and Physiology 2e*](https://openstax.org/details/books/anatomy-and-physiology-2e),
   read on the book's own page while writing the question. Cite the section, as
   in `"Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e,
   luku 4.3: Stages of Sleep. OpenStax. https://openstax.org/books/psychology-2e/pages/4-3-stages-of-sleep"`,
   and reuse a source constant when the file already has one for that section.
   See the README for the licence this puts the question under.
4. **Peer-reviewed articles found through PubMed**, read (abstract or full text)
   while writing the question, cited as `"Olshausen, B. A. & Field, D. J. (2004).
   Sparse coding of sensory inputs. Current Opinion in Neurobiology, 14(4),
   481–487."`. Use an article to support a well-established point the course is
   about (reviews are best), not to add research-level detail, single-study
   findings or numbers a first-year student is not expected to know.

Prefer the lecture notes, then OpenStax, then articles. Never write a fact from
memory: if no source at hand states it, leave it out. Wrong options and wrong
matches must be plainly wrong by the same sources, never only arguably wrong.

## Ideas

Every question lists in `ideas` the ideas it asks about, from `ideas.ts`: what a
student needs to know to answer it, not what its wrong options mention. An idea
is a group of closely related facts learnt together, such as the whole visual
pathway rather than each of its parts. Add a new idea to `ideas.ts` only when no
existing one fits, with a line saying what it covers.

Each idea should be asked by at least two question types, true/false not
counted, so the student meets it from more than one direction and cannot answer
from the look of one familiar question. The bank test enforces this. Its
`KNOWN_GAPS` list names the ideas still short of it: close a gap with a question
of a type the idea lacks, then delete the idea from the list. The list may only
shrink: a new gap fails the test, and so does a closed one still listed.

## Question types

- **Multiple choice (`mc`)**: four options, one right, no "all/none of the
  above". The right option must not stand out by length: the bank test fails when
  it is over 1.5 times the longest wrong option, or when the right option is the
  longest in over 35 % of all multiple-choice questions.
- **Ordering (`order`)**: 3–7 items, written in the correct order; only for a
  real sequence.
- **Matching (`match`)**: 3–5 pairs, every left term and every right answer
  unique, each pair unambiguous.
- **Open (`open`)**: a model answer of 1–4 sentences and 2–4 key points, each a
  point a full answer must contain. An LLM grades the answer against them, so
  they must be specific enough to grade by.
- **True/false (`tf`)**: don't write new ones. Guessing gets half of them right,
  so they show little of what the student knows. The existing ones stay.

## Every question

- A new question asks its idea from a different angle than the existing ones,
  not a reworded copy, so recognising one question does not answer the other.
- `level`: 1 basic fact, 2 understanding, 3 application or comparison.
- `explanation`: 1–3 sentences on why the answer is what it is.
- Plain, precise Finnish as in the existing questions, the Finnish course term
  first.
- A new question goes at the end of its topic file, with id `<topic>-<nn>`, the
  next unused number. Never renumber or reuse an id: the student's progress is
  keyed on it.
