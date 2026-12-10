# Memory N0tes — Content & Notes Guidelines

Authoritative content and presentation specification for all Class XII study notes.

## 1. Source of truth

The primary academic source depends on the subject.

### Mathematics — Odisha CHSE / Elements first

- Use the **Bureau's Higher Secondary (+2) Elements of Mathematics** published by the Odisha State Bureau of Text Book Preparation and Production as the primary textbook for Class XII Mathematics. Use Part I or Part II according to the chapter.
- Use the latest applicable **CHSE Odisha Mathematics syllabus and rationalised syllabus** to determine what is core examinable scope. Record the syllabus/reprint used when the scope is ambiguous.
- NCERT Mathematics is a secondary reference for cross-checking notation, definitions or a proof when useful. It must not silently replace or narrow the Elements chapter coverage.
- Preserve the Elements textbook's terminology, notation, methods, exercise patterns, assumptions, examples and expected solution depth.
- Use the Elements chapter number and title in the source note; do not use an NCERT chapter number merely because it differs.
- When Elements contains material omitted from the current rationalised CHSE outline, retain useful material only in a clearly labelled **Elements extension / textbook challenge** section. Do not describe it as compulsory syllabus content.
- Hard and unusual questions may be adapted from the concepts and exercise patterns in Elements. Write original variants and complete worked solutions; do not copy whole exercise sets or published answer keys.

### Physics, Chemistry and Biology — NCERT

- Use only the relevant **official NCERT Class XII textbook** as the academic source.
- NCERT is the authority for definitions, terminology, notation, formulae, assumptions, conditions, examples, diagrams, classifications and syllabus scope.
- Do not supplement these subjects with coaching modules, guidebooks, websites, memory-based facts or unsourced shortcuts.
- Do not silently repair, extend or reinterpret an NCERT statement. Flag genuine ambiguity for review.
- Keep the edition and textbook part in the page metadata or opening source note when useful.

### General source discipline

- Do not add JEE/NEET facts beyond the applicable subject's primary textbook and syllabus. An exam-oriented question may test an authorised idea at a harder level, but its underlying knowledge must remain traceable to the source.
- If the primary textbook, syllabus and a secondary reference appear to conflict, follow the current syllabus for exam-scope labels and the subject's primary textbook for the prescribed treatment. Flag unresolved conflicts instead of guessing.
## 2. Subjects and chapter folders

The sidebar dropdown represents subjects, not chapters: Maths, Physics, Chemistry and Biology. Selecting a subject displays its chapter groups. Every chapter group starts collapsed.

All content lives under `src/content/docs/topics/`.

### Mathematics, Physics and Chemistry

Use this four-page chapter structure:

The chapter folder contains four pages:

- `index.md` — complete compact notes, chapter map and final recap.
- `mcqs.mdx` — interactive Quiz questions in native Starlight Tabs.
- `derivations.md` — derivations, proofs and standard results.
- `important-questions.md` — quick index and written questions with answers.

Sidebar order: **Overview → MCQs → Derivations → Important Questions**.

- `index.md` is the complete chapter overview. Do not split its core notes across extra pages.
- `mcqs.mdx` contains the interactive objective question bank.
- `derivations.md` contains only relevant derivations, proofs and standard-result development.
- `important-questions.md` begins with a quick-jump index and then contains the full written answers.
- Never create or retain the old combined `questions.md` page for a migrated chapter.

### Biology

Biology must follow a Biology-appropriate structure. Do **not** force a derivations page into chapters where mathematical derivations are not relevant:

The chapter folder contains four pages:

- `index.md` — complete compact notes, chapter map and final recap.
- `mcqs.mdx` — interactive Quiz questions in native Starlight Tabs.
- `diagrams-and-processes.md` — NCERT diagrams, structures, cycles and processes.
- `important-questions.md` — quick index and written questions with answers.

Sidebar order: **Overview → MCQs → Diagrams & Processes → Important Questions**.

The Biology middle page is for NCERT-labelled diagrams, structures, cycles, pathways, processes, sequences, comparisons and their essential explanations. Preserve labels, locations, functions, stages, inputs/outputs and NCERT-specific distinctions. Use Mermaid for process flow and relationships; use a proper labelled figure when the exact biological shape or anatomical arrangement matters. Do not use Mermaid as a substitute for a scientifically accurate anatomical illustration.

## 3. Compression and writing style

These are memory notes, not rewritten textbook chapters.

- Prioritise examinable definitions, formulae, laws, properties, assumptions, conditions, units, constants, exceptions, special cases, examples from the relevant primary textbook, graph interpretations and labelled diagrams.
- Use concise clauses, symbols, arrows, tables, equations and visual relationships.
- Avoid textbook-style paragraphs, storytelling, filler, generic study advice, repeated explanations and decorative headings.
- Explain a point only as much as needed to make it unambiguous and memorable.
- Keep every important point from the subject's primary textbook and applicable syllabus; compression must not remove a condition, exception, unit, sign convention or logical step.
- Use the fewest pages that remain readable and complete. There is no fixed page or question count.
- Prefer a compact diagram or table over a paragraph when it improves recall.
- Do not shrink content into unreadable density. Readability and correctness outrank page count.

## 4. Chapter overview and interactive chapter map

Every chapter `index.md` must begin with a **Chapter map** containing active links to the real section headings below it.

- Make the map manually and deliberately. Every item must link to a heading on that page.
- Use stable, descriptive heading text and avoid renaming linked headings without updating the map.
- The map is navigation, not a decorative summary table. It must let the reader jump directly to every major concept group.
- Group closely related sections when useful, but do not hide a major section from the chapter's primary textbook.
- Use Markdown heading anchors and standard links; do not use non-functional placeholder links.
- End the page with a condensed final revision table/list containing the chapter's highest-value results.

The overview should cover the full chapter within the applicable scope of its primary textbook: concepts, formulae, symbol meanings, units, validity conditions, laws, trends, exceptions, graphs, diagrams, examples and key numerical relationships. For Maths, use Elements as the principal coverage reference and identify rationalised-syllabus extensions separately. Do not duplicate entire derivations or the question bank here.

## 5. Mathematics and chemical notation — KaTeX

Starlight-N0ct v1.3.0 KaTeX is enabled project-wide.

- Use KaTeX for every mathematical expression, including short symbols in prose, tables, option text and units where practical.
- Inline maths uses single-dollar delimiters: $a^2+b^2=c^2$.
- A display equation uses a single dollar sign on its own line before and after the expression.
- **Never use a bare source newline as a mathematical line break.** A raw newline or a new line beginning with `=` is not a reliable KaTeX equation row.
- For every multi-line derivation or chain of equalities, use `\\begin{aligned} ... \\end{aligned}` inside the display delimiters. Start each subsequent row with `\\` and put `&` immediately before the alignment point (normally `=`). Example:

  $
  \\begin{aligned}
  P(E\\cap F)
  &=P(E)+P(F)-P(E\\cup F)\\\\
  &=0.5+0.4-0.7\\\\
  &=0.2
  \\end{aligned}
  $

- Use `\\begin{gathered} ... \\end{gathered}` for centred rows that do not need alignment. Use matrix/cases environments for their intended structures; do not wrap an existing alignment or matrix in another alignment.
- Keep a single-line formula on one line. Do not split `\\boxed{...}` across raw Markdown lines; box only the final result of an aligned derivation.
- Use LaTeX commands supported by KaTeX. Avoid unsupported macros and malformed escaping.
- Do not write formulae as fenced code, code tabs, screenshots or Unicode-only approximations when KaTeX can render them.
- Define every non-obvious symbol close to its first important use.
- Keep units outside or inside math consistently; include dimensions where needed.
- Chemical species, ionic charges, reaction arrows, equilibrium arrows, states and reaction conditions use the mhchem command, for example $\ce{2H2 + O2 -> 2H2O}$.
- Use `\\ce{...}` for chemical notation; do not manually fake subscripts or superscripts when mhchem can express the chemistry accurately.
- Use each subject's primary textbook notation consistently throughout all four pages: Elements for Maths and NCERT for Physics, Chemistry and Biology.

### KaTeX correctness checklist

- Balance every brace and delimiter.
- Use `\\frac{...}{...}`, `\\mathrm{...}`, `\\text{...}` and `\\ce{...}` only with valid syntax.
- Do not place raw Markdown table pipes inside math expressions.
- Keep chemical commands inside math delimiters.
- Check all equations in the production build; a visually plausible source string is not proof that KaTeX compiled it.
- Scan display blocks for bare newlines between equation rows, leading `=`, nested `# Memory N0tes — Content & Notes Guidelines

Authoritative content and presentation specification for all Class XII study notes.

## 1. Source of truth

The primary academic source depends on the subject.

### Mathematics — Odisha CHSE / Elements first

- Use the **Bureau's Higher Secondary (+2) Elements of Mathematics** published by the Odisha State Bureau of Text Book Preparation and Production as the primary textbook for Class XII Mathematics. Use Part I or Part II according to the chapter.
- Use the latest applicable **CHSE Odisha Mathematics syllabus and rationalised syllabus** to determine what is core examinable scope. Record the syllabus/reprint used when the scope is ambiguous.
- NCERT Mathematics is a secondary reference for cross-checking notation, definitions or a proof when useful. It must not silently replace or narrow the Elements chapter coverage.
- Preserve the Elements textbook's terminology, notation, methods, exercise patterns, assumptions, examples and expected solution depth.
- Use the Elements chapter number and title in the source note; do not use an NCERT chapter number merely because it differs.
- When Elements contains material omitted from the current rationalised CHSE outline, retain useful material only in a clearly labelled **Elements extension / textbook challenge** section. Do not describe it as compulsory syllabus content.
- Hard and unusual questions may be adapted from the concepts and exercise patterns in Elements. Write original variants and complete worked solutions; do not copy whole exercise sets or published answer keys.

### Physics, Chemistry and Biology — NCERT

- Use only the relevant **official NCERT Class XII textbook** as the academic source.
- NCERT is the authority for definitions, terminology, notation, formulae, assumptions, conditions, examples, diagrams, classifications and syllabus scope.
- Do not supplement these subjects with coaching modules, guidebooks, websites, memory-based facts or unsourced shortcuts.
- Do not silently repair, extend or reinterpret an NCERT statement. Flag genuine ambiguity for review.
- Keep the edition and textbook part in the page metadata or opening source note when useful.

### General source discipline

- Do not add JEE/NEET facts beyond the applicable subject's primary textbook and syllabus. An exam-oriented question may test an authorised idea at a harder level, but its underlying knowledge must remain traceable to the source.
- If the primary textbook, syllabus and a secondary reference appear to conflict, follow the current syllabus for exam-scope labels and the subject's primary textbook for the prescribed treatment. Flag unresolved conflicts instead of guessing.
## 2. Subjects and chapter folders

The sidebar dropdown represents subjects, not chapters: Maths, Physics, Chemistry and Biology. Selecting a subject displays its chapter groups. Every chapter group starts collapsed.

All content lives under `src/content/docs/topics/`.

### Mathematics, Physics and Chemistry

Use this four-page chapter structure:

The chapter folder contains four pages:

- `index.md` — complete compact notes, chapter map and final recap.
- `mcqs.mdx` — interactive Quiz questions in native Starlight Tabs.
- `derivations.md` — derivations, proofs and standard results.
- `important-questions.md` — quick index and written questions with answers.

Sidebar order: **Overview → MCQs → Derivations → Important Questions**.

- `index.md` is the complete chapter overview. Do not split its core notes across extra pages.
- `mcqs.mdx` contains the interactive objective question bank.
- `derivations.md` contains only relevant derivations, proofs and standard-result development.
- `important-questions.md` begins with a quick-jump index and then contains the full written answers.
- Never create or retain the old combined `questions.md` page for a migrated chapter.

### Biology

Biology must follow a Biology-appropriate structure. Do **not** force a derivations page into chapters where mathematical derivations are not relevant:

The chapter folder contains four pages:

- `index.md` — complete compact notes, chapter map and final recap.
- `mcqs.mdx` — interactive Quiz questions in native Starlight Tabs.
- `diagrams-and-processes.md` — NCERT diagrams, structures, cycles and processes.
- `important-questions.md` — quick index and written questions with answers.

Sidebar order: **Overview → MCQs → Diagrams & Processes → Important Questions**.

The Biology middle page is for NCERT-labelled diagrams, structures, cycles, pathways, processes, sequences, comparisons and their essential explanations. Preserve labels, locations, functions, stages, inputs/outputs and NCERT-specific distinctions. Use Mermaid for process flow and relationships; use a proper labelled figure when the exact biological shape or anatomical arrangement matters. Do not use Mermaid as a substitute for a scientifically accurate anatomical illustration.

## 3. Compression and writing style

These are memory notes, not rewritten textbook chapters.

- Prioritise examinable definitions, formulae, laws, properties, assumptions, conditions, units, constants, exceptions, special cases, examples from the relevant primary textbook, graph interpretations and labelled diagrams.
- Use concise clauses, symbols, arrows, tables, equations and visual relationships.
- Avoid textbook-style paragraphs, storytelling, filler, generic study advice, repeated explanations and decorative headings.
- Explain a point only as much as needed to make it unambiguous and memorable.
- Keep every important point from the subject's primary textbook and applicable syllabus; compression must not remove a condition, exception, unit, sign convention or logical step.
- Use the fewest pages that remain readable and complete. There is no fixed page or question count.
- Prefer a compact diagram or table over a paragraph when it improves recall.
- Do not shrink content into unreadable density. Readability and correctness outrank page count.

## 4. Chapter overview and interactive chapter map

Every chapter `index.md` must begin with a **Chapter map** containing active links to the real section headings below it.

- Make the map manually and deliberately. Every item must link to a heading on that page.
- Use stable, descriptive heading text and avoid renaming linked headings without updating the map.
- The map is navigation, not a decorative summary table. It must let the reader jump directly to every major concept group.
- Group closely related sections when useful, but do not hide a major section from the chapter's primary textbook.
- Use Markdown heading anchors and standard links; do not use non-functional placeholder links.
- End the page with a condensed final revision table/list containing the chapter's highest-value results.

The overview should cover the full chapter within the applicable scope of its primary textbook: concepts, formulae, symbol meanings, units, validity conditions, laws, trends, exceptions, graphs, diagrams, examples and key numerical relationships. For Maths, use Elements as the principal coverage reference and identify rationalised-syllabus extensions separately. Do not duplicate entire derivations or the question bank here.

## 5. Mathematics and chemical notation — KaTeX

Starlight-N0ct v1.3.0 KaTeX is enabled project-wide.

- Use KaTeX for every mathematical expression, including short symbols in prose, tables, option text and units where practical.
- Inline maths uses single-dollar delimiters: $a^2+b^2=c^2$.
- A display equation uses a single dollar sign on its own line before and after the expression.
- **Never use a bare source newline as a mathematical line break.** A raw newline or a new line beginning with `=` is not a reliable KaTeX equation row.
- For every multi-line derivation or chain of equalities, use `\\begin{aligned} ... \\end{aligned}` inside the display delimiters. Start each subsequent row with `\\` and put `&` immediately before the alignment point (normally `=`). Example:

  $
  \\begin{aligned}
  P(E\\cap F)
  &=P(E)+P(F)-P(E\\cup F)\\\\
  &=0.5+0.4-0.7\\\\
  &=0.2
  \\end{aligned}
  $

- Use `\\begin{gathered} ... \\end{gathered}` for centred rows that do not need alignment. Use matrix/cases environments for their intended structures; do not wrap an existing alignment or matrix in another alignment.
- Keep a single-line formula on one line. Do not split `\\boxed{...}` across raw Markdown lines; box only the final result of an aligned derivation.
- Use LaTeX commands supported by KaTeX. Avoid unsupported macros and malformed escaping.
- Do not write formulae as fenced code, code tabs, screenshots or Unicode-only approximations when KaTeX can render them.
- Define every non-obvious symbol close to its first important use.
- Keep units outside or inside math consistently; include dimensions where needed.
- Chemical species, ionic charges, reaction arrows, equilibrium arrows, states and reaction conditions use the mhchem command, for example $\ce{2H2 + O2 -> 2H2O}$.
- Use `\\ce{...}` for chemical notation; do not manually fake subscripts or superscripts when mhchem can express the chemistry accurately.
- Use each subject's primary textbook notation consistently throughout all four pages: Elements for Maths and NCERT for Physics, Chemistry and Biology.

### KaTeX correctness checklist

- Balance every brace and delimiter.
- Use `\\frac{...}{...}`, `\\mathrm{...}`, `\\text{...}` and `\\ce{...}` only with valid syntax.
- Do not place raw Markdown table pipes inside math expressions.
- Keep chemical commands inside math delimiters.
 delimiters and incomplete braces. Every multi-line equality chain must use `aligned`.

## 6. Diagrams and visual explanations — Mermaid

Mermaid is enabled through Starlight-N0ct v1.3.0.

- Use a Mermaid diagram when it clarifies classification, decision logic, a process, a cycle, a causal relationship, a sequence or a comparison.
- Keep labels short, readable and scientifically precise.
- Choose the diagram layout by its shape, not by habit:
  - Use `flowchart TB` for short hierarchies and compact process sequences.
  - Use `flowchart LR` for a long sequence that would otherwise become excessively tall.
  - Use `mindmap` for broad classifications and trees with many sibling branches; it is often more legible than a wide top-down flowchart.
- Keep diagrams compact enough to read at the normal article-column width. Shorten labels, split unrelated branches or use a mindmap before allowing a large diagram to shrink into tiny text.
- Avoid decorative diagrams, unnecessary colour directives, long sentence-shaped nodes and tangled crossing edges.
- Place each diagram beside the related explanation, not in an unrelated appendix.
- Add a short text interpretation before or after every diagram so the important relationship is still clear to readers using assistive technology or a narrow screen.
- Mermaid fences are permitted for diagrams. A short `text` code fence is also allowed **only** for a high-value one-line memory cue or contrast.
- Keep these text callouts to one concise line; use them sparingly. Do not put paragraphs, question answers or ordinary formulae in code fences. Formulae belong in KaTeX.
- Expressive Code wrapping is enabled project-wide, so long one-line callouts wrap rather than forcing horizontal scrolling.
- Do not use ASCII art as a substitute for a graph or process diagram. Use Mermaid for relationships and an actual plotted/labelled graph when axes, gradients, slopes or curve shapes carry meaning.

## 7. MCQ bank — `mcqs.mdx`

Use the Starlight Quiz integration with native Starlight tabs. Import the components at the top of each MCQ page:

- `Quiz` and `QuizResults` from `starlight-quiz/components`.
- `Tabs` and `TabItem` from `@astrojs/starlight/components`.

Every MCQ is its own native `Tabs` block:

- **Question** tab: the question stem, answer choices and a short explanation inside a `Quiz` block.
- **More** tab: optional; use only for a genuinely useful trick, common mistake, deeper reasoning, condition or alternative interpretation.
- Do not add a More tab just to make all questions look identical.
- Do not use Expressive CodeTabs or synchronised code tabs.
- Use **one `Quiz` component per question**. The answer list uses `[x]` for each correct choice and `[ ]` for each incorrect choice.
- Give every `Quiz` an explicit, stable, unique `id`. Use a page prefix plus a zero-padded question number, such as `chem-solutions-q01`. Never omit IDs on a page containing multiple quizzes: an untitled quiz falls back to the same ID for every instance, which collapses the progress counter and overwrites saved answers.
- Set `autoNumber={true}` so displayed numbering follows the order of questions. Keep each question's ID stable when wording or ordering changes; do not reuse an ID for a different question.
- Keep the explanation inside the Quiz and short enough to read immediately after answering. The More tab may hold additional detail.
- Prefer one clearly correct answer. Use multiple correct answers only when the question explicitly asks the reader to select all correct statements.
- Add exactly one `QuizResults` component after the complete question bank, outside individual tab groups.
- Starlight Quiz tracks each question independently by its ID. Its single-choice default `autoSubmit` behaviour records the answer when selected; retain it for immediate per-question saving.
- **Partial attempts are supported:** readers may answer any subset and leave the rest blank. `QuizResults` reports answered questions out of the total, not just a final all-or-nothing submission.
- Starlight Quiz persists submitted answers in the browser's `localStorage`, scoped to the page path and quiz ID. Returning to the same page in the same browser restores saved answers. Unique stable IDs are mandatory for this to work reliably.
- Do not invent unsupported Quiz props or custom IDs. Use the installed plugin's documented component API.

### Question coverage and progression

There is **no fixed MCQ target**. Include as many as the chapter genuinely supports without sacrificing uniqueness.

1. Start with direct definitions, terminology and recognition from the subject's primary textbook.
2. Move to relationships, conditions, trends, interpretations and exceptions.
3. Include distinct applications, graph/diagram reading and conceptual comparisons.
4. Finish with multi-step reasoning and numerical applications where the chapter supports them.

Quality rules:

- No duplicate or near-duplicate questions.
- Do not reach a target by changing only numbers, names or option order.
- Each question should test a different concept, inference, condition, misconception, application or calculation pattern.
- Cover the chapter broadly; do not overproduce easy recall questions while leaving major concepts untested.
- Distractors must be plausible and diagnose a real misconception, not be absurd filler.
- Keep options mutually exclusive and grammatically parallel.
- Numerical questions must have one unambiguous answer, correct units and reasonable precision.
- Recheck every keyed answer and explanation against the subject's primary textbook, the applicable syllabus and the displayed formulae.
- Order questions progressively from foundational to challenging. Use concise concept labels/headings to group sections if they improve navigation.

## 8. Derivations, proofs and standard results

For Mathematics, Physics and Chemistry, `derivations.md` must be question-led: each major derivation is a Markdown subheading phrased as a question.

For every entry:

- State the required result in the heading.
- Begin with the appropriate primary-textbook law, definition, identity, assumption or diagram.
- Show the essential algebra/calculus/physical reasoning in a logically ordered sequence.
- Do not skip a transformation that a student must reproduce.
- Highlight the final result with KaTeX.
- State the assumptions, validity range, sign convention, units or domain restrictions that matter.
- Keep explanatory prose short; never replace the mathematical steps with a paragraph.
- Do not include derivations that are not supported by the subject's primary textbook or the clearly labelled extension scope.

Subject-specific emphasis:

- **Mathematics:** proofs, identity derivations, standard results, method conditions, domains, ranges, principal-value branches and restrictions.
- **Physics:** derivations from the correct physical law, diagrams where useful, vector/scalar nature, direction, sign conventions, units and limiting cases.
- **Chemistry:** mathematical development of NCERT relations, concentration/thermodynamic assumptions, particle counting and units. Chemical equations use mhchem.

## 9. Important written questions — `important-questions.md`

This page has two mandatory parts.

### A. Quick index at the top

- List every written question covered below.
- If the question is a derivation/proof already solved on `derivations.md`, link directly to that exact heading there.
- All other questions link to the matching answer heading further down the same page.
- Keep the index compact, numbered and usable as a quick revision navigator.
- Verify every anchor before completing the chapter.

### B. Full questions and answers

- Each question is a Markdown subheading.
- Put the complete answer immediately below it.
- Use normal Markdown prose, lists, tables and KaTeX; **never use fenced code blocks or CodeTabs for answers**.
- Keep answers appropriate to the expected mark level: concise 2-mark definitions/distinctions, clear 3-mark explanations and complete steps for numerical problems.
- For numericals show given values, required quantity, governing relation, substitution, calculation and final answer with units. This is ordinary formatted text and KaTeX, not a code block.
- Keep diagrams close to the answer they support.
- Do not copy MCQs here. Written questions should test explanation, comparison, derivation recall, interpretation, application or multi-step calculation.
- Include a deliberate mix of short answers and board-style long answers. Long answers must have enough working to be reproducible in an examination; never leave a question stem, numerical or proof without its answer.
- Prefer conceptually demanding and multi-step questions over repetitive direct substitutions. Include parameter-finding, converse/error-checking, case distinctions, linked conditions and proof/application combinations where the source supports them.

### C. Elements textbook challenges — Mathematics only

For every Maths chapter, add a distinct section titled **Tricky Questions — Elements** when the Elements textbook contains suitable challenge problems.

- Use problems adapted from the Odisha Bureau's Elements chapter and its exercise patterns, including difficult, non-routine and easily misapplied results. Do not pass off a newly invented question as a verbatim textbook question.
- Keep this section separate from ordinary important questions so readers can distinguish standard board preparation from deeper textbook practice.
- Give each tricky question a complete worked answer immediately below it. Show the key insight, all algebra/vector/probability steps, relevant conditions and a clearly marked final result.
- Include proof-based, parameter-based, reverse-reasoning, multi-stage numerical and common-trap problems where the chapter supports them.
- Add a quick-index entry for every tricky question. Never use an index link that points to a missing or unanswered heading.
- Tag or state when a problem uses Elements material beyond the current rationalised CHSE syllabus. Do not label that extension as compulsory exam scope.
- Challenge means deeper reasoning, not facts outside the allowed textbook. Keep notation and methods consistent with Elements.

## 10. Subject-specific standards

### Chemistry

- Preserve chemical formulae, charges, reaction conditions, catalysts, state symbols and equilibrium arrows.
- Distinguish definitions, assumptions, idealisations, approximations and limiting cases.
- Include mechanisms, intermolecular interactions, graphs, reaction sequences and structure/property relationships only where NCERT includes them.
- Use mhchem for all reactions and chemical species.
- For physical chemistry numericals, show the formula, correct unit conversions, substitution and final unit.
- For concentration calculations, distinguish solution volume from solvent mass; for gas-law expressions use the correct temperature and pressure units.

### Physics

- Every formula must identify symbols, SI units and the conditions in which it applies.
- Explicitly preserve scalar/vector distinctions, directions, sign conventions and reference axes.
- Include important diagrams, circuit/ray/field configurations, graph slopes and areas, limiting cases and dimensional checks.
- Derivations must start from the appropriate physical law and retain assumptions.
- MCQs should include conceptual, graph-based, dimensional, diagram-based and numerical reasoning where relevant.
- Numerical written answers follow: given → required → relation → substitution → result with unit.

### Mathematics

- Treat Odisha CHSE Class XII Mathematics and the Bureau's Elements of Mathematics Part I/II as the primary syllabus and textbook references; use NCERT only as a secondary cross-check.
- Preserve Elements notation, chapter ordering, exercise methods, proof conventions, domains, ranges, intervals, principal-value branches, denominator restrictions and determinant/matrix dimension conditions.
- Include the full Elements chapter concepts, identities, theorems, formulae, standard results and geometric interpretations. Separate material not in the current rationalised CHSE scope under an explicit **Elements extension / textbook challenge** label.
- Use correct mathematical notation and show logically ordered solution steps. Never skip a domain check, condition, sign, direction or necessary intermediate step.
- MCQs should progress from direct Elements results to application, error analysis and multi-step reasoning.
- Important Questions must contain complete answers to every listed question. Add a separate **Tricky Questions — Elements** section with harder, fundamentally challenging, fully solved textbook-style problems.
- Use KaTeX for all notation. Verify every calculation independently; do not trust a secondary solution page as the answer key.
### Biology

- Prioritise labelled structures, locations, functions, stages, cycles, sequences, inputs/outputs, comparisons and NCERT terminology.
- Keep every label on a diagram unambiguous; follow the figure's orientation and hierarchy.
- Convert processes into ordered flow diagrams where that preserves their biology.
- Use comparison tables for similar structures, stages, groups or processes.
- Do not invent a mathematical derivation page. Use the Diagrams & Processes page for actual Biology content.
- MCQs should cover identification, order, function, location, cause/effect, diagram labels and concept application.

## 11. Sidebar, metadata and links

- Every chapter group starts collapsed.
- Subject dropdown entries remain the four subjects; do not turn chapters into top-level subjects.
- Use the standard page order defined in Section 2.
- Every content file has valid frontmatter with a title and description.
- Use clear page titles and sidebar labels.
- Update the relevant subject index and `n0ct.config.mjs` whenever a chapter is added, renamed or removed.
- Links in chapter maps and quick indexes must resolve to real headings/pages.
- Use root-relative internal links such as `/topics/chem/solutions/derivations/#heading-id` for cross-page navigation. The N0ct base-path integration adds the GitHub Pages base automatically.
- Avoid relative cross-page links: the configured Starlight links validator rejects them.

## 12. Starlight-N0ct v1.3.0 implementation contract

The project uses the published `@n0ctanedev/starlight-n0ct` v1.3.0 API.

- Configure Starlight through `starlight(n0ctane(n0ctConfig))`.
- Register Astro-side features through `...n0ctaneAstro(n0ctConfig)` **before** the Starlight integration.
- Enable `integrations.katex`, `integrations.mermaid` and `integrations.quiz` in `n0ct.config.mjs`.
- Pin KaTeX using npm `overrides` and Yarn `resolutions` at `^0.19.1`.
- Enable `integrations.pwa: {}`. Keep `manifest.webmanifest`, `pwa-192.png`, `pwa-512.png`, `sw.js` and `offline.html` in `public/`; use relative manifest URLs and a service-worker scope compatible with Astro's configured base path.
- Keep the N0ctane install button enabled unless there is a deliberate reason to hide it; it must remain browser-event-driven.
- Keep the existing useful N0ct integrations enabled; Blog and announcement remain disabled.
- Enable Expressive Code word wrapping in `astro.config.mjs` through `expressiveCode.defaultProps.wrap: true`. This is a fallback for any necessary code display, not permission to use code blocks for study notes.
- Use native Starlight `Tabs` / `TabItem` for MCQ Question / More navigation.
- Do not author `:::code-tabs`, answer code blocks or code-tab formula groups in study content.
- Preserve the theme presets, topic dropdown and current GitHub Pages base path.

## 13. Completion checklist

- [ ] Academic statements are traceable to the correct primary textbook (Elements + current CHSE syllabus for Maths; NCERT for other subjects).
- [ ] Overview covers every required primary-textbook concept in the applicable scope and ends with a condensed recap.
- [ ] Chapter map links to every major section heading.
- [ ] All formulae compile with KaTeX; chemical notation uses mhchem correctly.
- [ ] Mermaid diagrams are meaningful, readable and accompanied by text.
- [ ] MCQs use one native Starlight Tabs block per question and one Quiz component per question.
- [ ] Every Quiz has a stable, unique ID and automatic display numbering.
- [ ] A page with multiple Quiz components produces the expected aggregate question count.
- [ ] Partial attempts work; submitted answers restore from localStorage.
- [ ] MCQs are distinct, progressively difficult and fully answer-checked.
- [ ] Exactly one QuizResults appears after the MCQ bank.
- [ ] Derivations are question-led and show reproducible steps.
- [ ] Important Questions begins with complete quick-jump links.
- [ ] Derivation links point to the correct derivation headings.
- [ ] Written answers use Markdown and KaTeX, not code blocks.
- [ ] Every long-answer question has a complete, reproducible worked answer.
- [ ] Maths includes a distinct, indexed Tricky Questions — Elements section where suitable, with all solutions and syllabus extensions labelled.
- [ ] Sidebar order and collapsed behaviour are correct.
- [ ] No old combined questions.md or CodeTabs remain in the migrated chapter.
- [ ] Content validation, Astro checks and production build all pass.
