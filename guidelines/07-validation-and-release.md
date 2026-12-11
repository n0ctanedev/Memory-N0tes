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
- Boards Questions begins with a section index and supplies complete, checked answers.
- CHSE PYQs are not confused with probable/sample questions.
- JEE/NEET PYQs carry the correct year and worked explanations.
- General MCQ and entrance pages use native Quiz components without parallel quiz UI.
- No unsupported quotas, filler, empty sections or placeholder files were added.
- Every internal link, sidebar entry, image reference and video embed resolves.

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
- Include scope, source types, assets, validation performed and outstanding gaps in the PR body.
- Never merge unless the maintainer explicitly requests it.
