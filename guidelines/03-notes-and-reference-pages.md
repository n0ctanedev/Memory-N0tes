# 3. Notes, diagrams and reference pages

## Chapter overview — index.mdx

Keep the existing overview's content structure and presentation. The extension changes to MDX to support imports and synced tabs; it is not permission to rewrite the chapter into a new format.

- Keep concise, complete, exam-oriented notes.
- Preserve definitions, laws, conditions, assumptions, units, exceptions, sign conventions, notation, diagrams, graphs, classifications and useful textbook examples.
- Use headings, tables, callouts and short explanations. Avoid filler, generic study advice and repeated explanations.
- Put the Hindi revision-video tabs at the very top of the chapter, before the notes.
- Keep the existing chapter map/quick navigation and final revision summary when present.
- Maths follows Elements notation and treatment; distinguish CHSE scope from textbook extensions where relevant.
- PCB notes use NCERT terminology and treatment while respecting CHSE scope.

## Reference formulas in chapter-overview notes

- In Maths chapter-overview notes, visibly box the reusable formulas, standard integral/derivative forms, named identities, laws, theorem statements and test criteria students should recall or apply.
- Give each important reference formula its own display-math block. Do not compress a long list of unrelated identities into one aligned block; separate them with blank lines so each formula is easy to scan.
- Do **not** box a worked example's last line merely because it is the final answer. Keep example calculations and context-specific numerical/algebraic answers unboxed; show the reasoning normally.
- Keep assumptions, domains, case conditions and explanatory setup outside the box unless they are inseparable from the statement. A reusable identity belongs in a reference box; a one-off calculation does not.
- In the two migrated Maths overview pages (Integrals and Applications of Derivatives), precede every boxed reference-formula display block with `{/* reference-formula */}`. The content check verifies the marker, box and worked-example separation.

## Internal search tags

Every overview/index and notes page (`index.md` / `index.mdx`) and every formula-sheet or rule-sheet page must declare a frontmatter `tags` array. These tags are search metadata only; they are hidden in the published UI by `integrations.tags.show: false` and must not be repeated as visible chips or prose.

- Add a separate tag for each meaningful main content heading and searchable named item: laws, formulas, reactions, definitions, classifications, standard forms, named tests and methods.
- Keep separate concepts separate. For example, `Henry` and `Raoult` are two separate tags; do not combine them into `Henry's law and Raoult's law`.
- Use precise names a student is likely to search (`Henry`, `Raoult`, `Bayes' theorem`, `Coulomb's law`, `Cannizzaro reaction`, `integration by parts`).
- Subject indexes should include the subject identity and the names of the published chapter topics listed there.
- Keep the list concise, accurate, de-duplicated and within the schema's 20-tag maximum.
- Do not add these tags to General MCQ, Boards Questions, JEE/NEET banks, derivations, diagrams/processes, resources or other page types.

## KaTeX — strict correctness

KaTeX correctness is mandatory, especially in Maths.

- Every mathematical expression must use valid single-dollar delimiters. Inline: $...$. Display math: a single $ on a line by itself before and after the expression.
- This includes variables, numbers with mathematical units, fractions, powers, subscripts, inequalities, vectors, matrices, table expressions, answer choices and worked steps.
- Never leave TeX commands such as \frac, \sqrt, \Delta, \mathrm, \ce or \boxed outside math delimiters.
- Do not use $$...$$, \(...\) or \[...\]. Do not mix delimiter styles.
- Check every opening/closing dollar sign, brace, command and environment. Do not assume a long page is valid because some expressions render.
- Use source-consistent notation. Define symbols, units, domains, sign conventions and validity conditions.
- Chemical species and reactions use mhchem inside math, for example $\ce{2H2 + O2 -> 2H2O}$.
- Multiline derivations use valid aligned or gathered environments. Alignment points must be correct. Do not start a row with a bare equals sign or nest math environments.
- In chapter-overview notes, box reusable reference formulas and identities as described above. Do not box worked-example final answers or intermediate working merely to emphasise the last line.

Visually review rendered math and run the KaTeX check. Fix syntax errors instead of replacing expressions with plain-text approximations.

## Derivations — PCM

Create derivations.md when the chapter contains meaningful derivations, proofs or standard results.

- Give full, reproducible steps; do not replace a derivation with prose or skip a transformation students must reproduce.
- Start from the correct law, definition, identity, diagram or assumption.
- State conditions, domains, units, sign conventions and limits affecting the result.
- Include a graph, physical sketch, circuit, ray diagram or other figure wherever it improves the derivation.
- Typeset the final result correctly in KaTeX.
- Do not manufacture derivations for chapters that do not need them.

## Diagrams and processes — Biology

Use diagrams-and-processes.md for useful biological diagrams, structures, pathways, cycles and ordered processes.

- Use clear NCERT-style diagrams where appropriate; a diagram is not compulsory for every subsection.
- Include accurate labels, orientation, hierarchy, arrows and a short text explanation.
- Prefer clean original SVGs or properly reusable, attributed assets over blurry screenshots.
- Store each asset in the chapter's assets/ directory and provide meaningful alt text.
- Never create a derivations page for Biology.

## Formula sheets — optional

Create `formula-sheet.md` when a chapter or subject benefits from a dedicated formula reference.

Use a consistent **setup / conditions → final result** layout. This is a separate rule for `formula-sheet.md`; do not apply it mechanically to the chapter-overview notes, which also box important reusable identities and criteria:

- Box only the final formula or final result that the student should recall or apply. Precede each boxed display-result block with the hidden source marker `<!-- formula-result -->`; this lets the content validator check final results without mistakenly requiring setup/case expressions to be boxed.
- Do not box definitions, substitutions, variable declarations, assumptions, domain restrictions, sign conventions, validity conditions, labels, case conditions or intermediate steps.
- When a result has several cases, show the case condition as ordinary unboxed mathematics, then put only that case's final formula in a box. Keep every case visually separate.
- A derivation or chain of transformations is not a formula card: leave its working unboxed and box only the last line/result.
- A standard identity may be left unboxed when it is only a supporting substitution or convention; box it only when the identity itself is a final reference result.
- Separate distinct variants with a real blank line / separate display-math block. Do not compress a long list of cases into one tightly packed aligned block.
- Related formulas may be grouped under a shared heading, but keep enough vertical spacing to distinguish each formula and each condition.

Keep symbol meanings, SI units, validity conditions and caveats adjacent to the relevant formula, outside the box. Do not add unrelated equations just to fill the sheet. Subject-level formula sheets may remain at `topics/<subject>/formula-sheet.md`.

## Rule sheets — optional

Create rule-sheet.md for useful rule systems such as IUPAC naming, reaction rules, conventions, classifications or decision procedures.

Use a table with whichever columns fit: **Rule/element**, **When to use**, **How to apply**, **Example**, and **Result/object**. Keep examples correct and sufficiently explicit. Do not create a rule sheet when there is no meaningful rule set.

## Resources — optional

Use resources.md for a small, curated set of useful external references: textbooks, official syllabus/papers, Hindi videos, question-bank references and supplementary learning material. Avoid link dumps. Actual notes and questions must remain useful without opening external links.
