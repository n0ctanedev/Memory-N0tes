# 6. Chapter-generation workflow

Follow this sequence whenever an AI or contributor is asked to generate/refactor a chapter.

## 1. Confirm chapter and optional pages

- Identify the exact subject and chapter.
- Work on that chapter only. Do not touch another chapter, even when unrelated problems are visible.
- Decide whether derivations/diagrams, a formula sheet and a rule sheet are appropriate from the curriculum and topic.
- If optional-page usefulness cannot be determined confidently, ask which optional pages the maintainer wants. Do not assume.

## 2. Gather sources before writing

Build a source plan before drafting:

- Applicable CHSE syllabus and official examination notices for board content.
- Elements for Mathematics notes; NCERT for PCB notes.
- Current NTA/JEE Advanced syllabus and official paper/key sources for entrance content.
- Hindi revision videos from trusted teachers/channels.
- Actual PYQs, workbooks, test papers and chapter-wise question collections.
- Suitable diagrams/figures and their reuse/licensing status.

Inspect sources, not just search-result titles. Check chapter mapping, syllabus year, exam year, question identity, answer key and reuse terms.

## 3. Write chapter notes

- Keep the established overview structure and migrate the chapter overview to index.mdx.
- Place the Hindi synced video tabs at the top.
- Curate notes from the correct subject source and syllabus.
- Preserve important conditions, exceptions, units, notation and conceptual relationships.
- Use valid KaTeX for all mathematical expressions and inspect the rendered result.

## 4. Create optional reference pages

Create relevant formula, rule and resources pages only when useful. Formula sheets use identity/formula pairs with one individually boxed formula per entry. Rule sheets use a compact table. Never create empty optional files.

## 5. Create derivations or diagrams

- PCM: write full, reproducible derivations where appropriate.
- Biology: add useful diagrams and processes.
- Include graphs and figures where they improve understanding.
- Store downloaded assets inside the chapter's assets/ folder and avoid duplicate files.

## 6. Create Boards Questions and General MCQ

- Boards Questions: curate actual CHSE PYQs and sourced CHSE-pattern probable questions, provide full worked answers, add diagrams when needed, and start with section quick navigation.
- General MCQ: use native Quiz components, organise into sections and increase difficulty progressively.
- Do not invent filler or arbitrary question quotas. Report source gaps.

## 7. Create JEE/NEET pages

- Use the relevant exam sources and current syllabus.
- Prefer pre-composed, chapter-wise questions and verified PYQs.
- Add a year label to every PYQ.
- Provide worked explanations and keep the page concise.
- Do not create exam pages where the chapter is not syllabus-eligible.

## 8. Final audit and PR

Check source alignment, revision videos, question wording, answers, calculations, diagrams, labels, links and KaTeX. Run repository checks/build and prepare a focused PR. Report what was sourced, what was verified, gaps and actual check results. Never merge unless the maintainer asks.
