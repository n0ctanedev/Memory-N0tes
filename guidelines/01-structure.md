# 1. Project and chapter structure

## Subject structure

Study content lives under src/content/docs/topics/<subject>/.

Subject identifiers are maths, phys, chem and biology. A subject-level index is topics/<subject>/index.md. It must list only chapters that are actually published; do not list the full syllabus as if all chapters are ready.

## Chapter files

A chapter lives at topics/<subject>/<chapter-slug>/. Keep these filenames:

| File | Purpose | Requirement |
|---|---|---|
| index.mdx | Chapter overview and notes, including Hindi revision-video tabs | Required |
| general-mcq.mdx | Sectioned general MCQ bank | Required |
| boards-questions.md | CHSE PYQs and CHSE-pattern probable questions, with worked answers | Required for a completed board-preparation chapter |
| derivations.md | Full derivations and standard results | PCM, when appropriate |
| diagrams-and-processes.md | Biology diagrams and processes | Biology, when appropriate |
| jee-mains.mdx | JEE Main question bank | Maths, Physics and Chemistry chapters in the current JEE syllabus |
| jee-advanced.mdx | JEE Advanced question bank | Maths, Physics and Chemistry chapters in the current JEE Advanced syllabus |
| neet.mdx | NEET question bank | Physics, Chemistry and Biology chapters in the current NEET syllabus |
| formula-sheet.md | Formula/identity reference | Optional |
| rule-sheet.md | Rules, naming systems or classifications | Optional |
| resources.md | Curated external resources | Optional |

Do not create an optional page merely to make every chapter folder look identical. For example, do not add a Chemistry derivations page when the chapter has no meaningful derivations. Do not create exam pages for chapters outside that exam's applicable syllabus. Never create NEET Mathematics or JEE Biology pages.

## Optional-page decisions

Before generating a chapter, decide whether derivations/diagrams, a formula sheet and a rule sheet are useful for that chapter. Use the curriculum and topic to decide when this is clear. If an optional page's usefulness cannot be determined confidently, ask the maintainer which optional pages to include. Never assume just to fill the sidebar.

## Sidebar registration

- Register only real chapters and files that exist.
- Chapter groups remain collapsed.
- Preserve the established order where applicable: Overview → General MCQ → optional Formula/Rule Sheets → Derivations/Diagrams → Boards Questions → applicable JEE/NEET pages → Resources.
- Optional page entries must be conditional on the corresponding file existing. Missing files must never create broken sidebar links.
- Add a chapter to the subject index/sidebar only when its overview and intended published pages are real.
- When a chapter is reset or removed, update its subject index and sidebar registration in the same change.
- Do not create empty folders to reserve future chapter paths.

## Internal search tags

Add a `tags` frontmatter array to every subject index, chapter overview (`index.md` / `index.mdx`), formula sheet and rule sheet. These are Pagefind metadata, not visible page labels: the site config keeps `integrations.tags.show: false`. Tag the page's real searchable content with separate, focused strings for each main heading/concept, named law, formula, reaction, definition, classification and method. For example, use separate `Henry's law` and `Raoult's law` entries rather than one combined `Henry's law and Raoult's law` tag. Prefer the actual searchable name (`Henry`, `Raoult`, `Bayes' theorem`, `integration by parts`, `Cannizzaro reaction`) rather than generic umbrella terms. Keep tags relevant to the page, avoid duplicates and use no more than 20 tags per page. Subject indexes should tag the subject and the published chapters/concepts they link to.

Do **not** add these internal tags to General MCQ, Boards Questions, JEE/NEET banks, derivations, diagrams/processes, resources or blog posts. Those pages are deliberately outside this authoring rule.

## Asset organisation

Store chapter-specific downloaded or authored assets inside:

~~~text
src/content/docs/topics/<subject>/<chapter>/assets/
~~~

Use descriptive filenames and meaningful alt text. Keep each asset beside the chapter that uses it, avoid duplicate downloads, and reference it with a relative path. Do not scatter chapter assets in the repository root or public folder.
