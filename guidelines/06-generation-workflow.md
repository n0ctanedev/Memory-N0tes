# 6. Chapter-generation workflow

Follow this sequence whenever an AI or contributor is asked to generate/refactor a chapter.

## 1. Confirm chapter and optional pages

- Identify the exact subject and chapter.
- Work on that chapter only. Do not touch another chapter, even when unrelated problems are visible.
- Decide whether derivations/diagrams, a formula sheet and a rule sheet are appropriate from the curriculum and topic.
- If optional-page usefulness cannot be determined confidently, ask the maintainer which optional pages to include. Do not assume.

## 2. Gather sources before writing

Build a source plan before drafting:

- Applicable CHSE syllabus and official examination notices for board content.
- Elements for Mathematics notes; NCERT for PCB notes.
- Current NTA/JEE Advanced syllabus and official paper/key sources for entrance content.
- Hindi revision videos from trusted teachers/channels.
- Actual PYQs, workbooks, test papers and chapter-wise question collections.
- Suitable diagrams/figures and their reuse/licensing status.

Inspect sources, not just search-result titles. Check chapter mapping, syllabus year, exam year, question identity, answer key and reuse terms. Build a topic-by-topic coverage matrix before selecting questions so no examinable subtopic is missed.

## 3. Write chapter notes

- Keep the established overview structure and migrate the chapter overview to index.mdx.
- Place the Hindi synced video tabs at the top.
- Curate notes from the correct subject source and syllabus.
- Preserve important conditions, exceptions, units, notation and conceptual relationships.
- Use valid KaTeX for all mathematical expressions and inspect the rendered result.

## 4. Add internal search tags

For the subject index, chapter overview/notes page and every formula/rule sheet, add an individual `tags` frontmatter entry for the page's important main headings and named searchable items. Keep names separate rather than combining multiple laws or reactions into one tag. Subject indexes should also include the published chapter topics they list. These metadata tags are hidden on the live page and must remain internal to search. Do not add them to question banks, derivations, diagrams or resources.

## 5. Create optional reference pages

Create relevant formula, rule and resources pages only when useful. Formula sheets use identity/formula pairs with one individually boxed formula per entry. Rule sheets use a compact table. Never create empty optional files.

## 6. Create derivations or diagrams

- PCM: write full, reproducible derivations where appropriate.
- Biology: add useful diagrams and processes.
- Include graphs and figures where they improve understanding.
- Store downloaded assets inside the chapter's assets/ folder and avoid duplicate files.

## 7. Create Boards Questions and General MCQ

- Boards Questions must contain **at least 30 distinct questions**, with complete worked answers. Cover the full CHSE chapter scope, include identifiable CHSE PYQs wherever available and fill topic/format gaps with source-grounded CHSE-pattern probables. Include short, long, numerical, proof, graph and diagram formats where applicable to the current CHSE pattern.
- General MCQ must contain **at least 25 distinct native Quiz questions**, each with a checked answer and explanation. Cover the chapter progressively from foundational understanding to challenging application/synthesis.
- Use stable question numbering for Boards Questions (Q01, Q02, …) and stable unique Quiz IDs for MCQs.
- Vary the tested skill and difficulty. Do not pad counts with duplicates, cosmetic number changes or unsupported filler.
- Do not label invented practice as a sourced probable or PYQ. Preserve source locators and verification notes in chapter resources/disclosure.

## 8. Create JEE/NEET pages

- Create only the exam pages relevant to the chapter's current official syllabus.
- JEE Main: **minimum 20 distinct questions**.
- JEE Advanced: **minimum 20 distinct questions**.
- NEET: **minimum 20 distinct questions**.
- These minimums apply separately to each applicable exam page, not as a combined entrance total.
- Use verified PYQs plus source-grounded probable/practice questions where necessary. Preserve paper/year/shift identity and check original question papers and official answer keys for every PYQ.
- Provide complete worked explanations for every item.
- Include a real progression in difficulty and a variety of formats actually supported by the exam and Quiz component.
- Do not invent question provenance, fabricate PYQs, repeat questions or add out-of-syllabus filler to reach the count.

## 9. Final audit, publication and PR

Check source alignment, coverage matrix, revision videos, question wording, PYQ identity, answers, calculations, diagrams, labels, links and KaTeX. Confirm the minimum counts mechanically and by manual review. Before publishing a new chapter or a substantial chapter update, add its chapter-only announcement and verify the PWA notification manifest according to [Publication and notification channels](07-validation-and-release.md#publication-and-notification-channels). Keep blog posts in the Blog channel; do not use the chapter-announcement list for unrelated news. Run repository checks/build and prepare a focused PR. Report counts, PYQ/probable split, source coverage, notification changes, verification gaps and actual check results. Never merge unless the maintainer asks.
