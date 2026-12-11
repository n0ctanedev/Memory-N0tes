# 7. Validation and pull requests

## Content review

Before a PR, confirm:

- Only the requested chapter was edited, except for necessary shared infrastructure/sidebar registration.
- Academic source and applicable syllabus were followed.
- Every mathematical expression uses valid single-dollar KaTeX delimiters; no raw TeX commands remain outside math.
- Chemical species/reactions use mhchem inside KaTeX.
- Formula-sheet formulas are individually boxed and readable.
- Derivations show reproducible steps and assumptions.
- Diagrams are accurate, labelled, legible and stored in the chapter's assets/ directory.
- Revision videos are Hindi, relevant, accessible and use consistent synced provider tabs.
- Boards Questions begins with a section index, contains at least **30 distinct numbered questions**, and supplies complete, checked worked answers.
- General MCQ contains at least **25 distinct native Quiz blocks**, with stable unique IDs, keyed answers and explanations.
- Every applicable JEE Main page and JEE Advanced page contains at least **20 distinct questions**; every applicable NEET page also contains at least **20**.
- Each question bank covers the full applicable syllabus, with varied question types and a progressive spread of difficulty.
- CHSE PYQs are not confused with probable/sample questions; PYQ year/paper/shift and official answer record are verified.
- Entrance PYQs carry the correct year/paper/session and worked explanations.
- General MCQ and entrance pages use native Quiz components without parallel quiz UI.
- No duplicate variants, fabricated provenance, unsupported filler, empty sections or placeholder files were added.
- Every internal link, sidebar entry, image reference and video embed resolves.

A page below its minimum is incomplete. Do not report it as finished or merge it as a completed question bank.

## Legacy-bank migration

The minimums apply to every newly authored or refactored question bank. Existing chapters are migrated one chapter at a time, consistent with the one-chapter workflow. Until an existing chapter has been rebuilt to all applicable minimums, it must remain explicitly listed in the legacy-bank exemption set in `scripts/check-content.mjs`. Remove that chapter from the set in the same PR that brings every applicable question page up to the new minimum. Never add a newly created chapter to the exemption set.

The validator enforces the minimums for every chapter outside that explicit legacy set. It also continues to validate IDs, keyed answers, QuizResults, Boards navigation and worked-answer presence on legacy pages.

## Automated checks

Run:

~~~sh
npm run check
npm run build
~~~

The content and KaTeX checks are included in npm run check. Do not claim checks passed unless their exit status confirms success. Fix failures caused by the change. If unrelated pre-existing issues block validation, report the exact failure and do not claim a clean build.

## Pull-request scope

- Use a focused branch and clear PR title/summary.
- Keep guideline/structure changes separate from chapter refactors.
- Do not mix unrelated chapters or opportunistic formatting changes into a chapter PR.
- Include scope, total question counts per page, PYQ/probable/practice split, source types, assets, validation performed and outstanding gaps in the PR body.
- Never merge unless the maintainer explicitly requests it.
