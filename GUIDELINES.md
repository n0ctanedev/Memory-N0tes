# Memory N0tes — Content & Notes Guidelines

Authoritative content and presentation specification for all Class XII study notes.

## 1. Source of truth

The primary academic source depends on the subject.

### Mathematics — Odisha CHSE / Elements first

- Use the **Bureau's Higher Secondary (+2) Elements of Mathematics** published by the Odisha State Bureau of Text Book Preparation and Production as the primary textbook for Class XII Mathematics. The supplied older consolidated edition is one volume; the current Part I / Part II presentation is a split of that same content, not a revision. Use the consolidated edition as one continuous reference and preserve its original chapter numbers, titles, terminology and exercise patterns. Mention Part I / Part II only as a locating aid when needed.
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

All content lives under src/content/docs/topics/; chapter groups remain collapsed.

- Maths: index.md, general-mcq.mdx, derivations.md, boards-questions.md, jee-mains.mdx and jee-advanced.mdx.
- Physics/Chemistry: the same six pages plus neet.mdx.
- Biology: index.md, general-mcq.mdx, diagrams-and-processes.md, boards-questions.md and neet.mdx.
- Maths, Physics and Chemistry each have one subject-level formula-sheet.md.

Sidebar order: Overview → General MCQ → Derivations → Boards Questions → JEE Main → JEE Advanced; Physics/Chemistry add NEET. Biology uses Overview → General MCQ → Diagrams & Processes → Boards Questions → NEET.

Do not retain legacy mcqs.mdx, important-questions.md or combined questions.md pages.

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

Starlight-N0ct v1.5.1 KaTeX is enabled project-wide.

- Use KaTeX for every mathematical expression, including short symbols in prose, tables, option text and units where practical.
- Inline maths uses single-dollar delimiters: $a^2+b^2=c^2$.
- A display equation uses a single dollar sign on its own line before and after the expression.
- Use LaTeX commands supported by KaTeX. Avoid unsupported macros and malformed escaping.
- Do not write formulae as fenced code, code tabs, screenshots or Unicode-only approximations when KaTeX can render them.
- Define every non-obvious symbol close to its first important use.
- Keep units outside or inside math consistently; include dimensions where needed.
- Chemical species, ionic charges, reaction arrows, equilibrium arrows, states and reaction conditions use the mhchem command, for example $\ce{2H2 + O2 -> 2H2O}$.
- Use `\\ce{...}` for chemical notation; do not manually fake subscripts or superscripts when mhchem can express the chemistry accurately.
- Use each subject's primary textbook notation consistently throughout all four pages: Elements for Maths and NCERT for Physics, Chemistry and Biology.



**Multiline KaTeX rule (mandatory):** Never use a bare source newline as a mathematical line break, and never put a line-leading `=` in a display expression. Use `\\begin{aligned} ... \\end{aligned}` for multi-line derivations; separate rows with `\\` and align at `&=`. Use `gathered` for centred rows without an alignment point. Keep `\\boxed{...}` on one row and box only the final result. Do not nest existing matrix, cases or alignment environments.

```md
$
\\begin{aligned}
P(E\\cap F)
&=P(E)+P(F)-P(E\\cup F)\\\\
&=0.5+0.4-0.7\\\\
&=0.2
\\end{aligned}
$
```

### KaTeX correctness checklist

- Balance every brace and delimiter.
- Use `\\frac{...}{...}`, `\\mathrm{...}`, `\\text{...}` and `\\ce{...}` only with valid syntax.
- Do not place raw Markdown table pipes inside math expressions.
- Keep chemical commands inside math delimiters.
- Check all equations in the production build; a visually plausible source string is not proof that KaTeX compiled it.
- Scan display blocks for bare newlines between equation rows, leading `=`, nested dollar delimiters and incomplete braces. Every multi-line equality chain must use `aligned`.

## 6. Diagrams and visual explanations — Mermaid

Mermaid is enabled through Starlight-N0ct v1.5.1.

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

## 12. Starlight-N0ct v1.5.1 implementation contract

The project uses the published `@n0ctanedev/starlight-n0ct` v1.5.1 API.

- Configure Starlight through `starlight(n0ctane(n0ctConfig))`.
- Register Astro-side features through `...n0ctaneAstro(n0ctConfig)` **before** the Starlight integration.
- Enable `integrations.katex`, `integrations.mermaid` and `integrations.quiz` in `n0ct.config.mjs`.
- Pin KaTeX using npm `overrides` and Yarn `resolutions` at `^0.19.1`.
- Enable `integrations.pwa: {}`. Keep `manifest.webmanifest`, `pwa-192.png`, `pwa-512.png`, `sw.js` and `offline.html` in `public/`; use relative manifest URLs and a service-worker scope compatible with Astro's configured base path.
- Keep the N0ctane install button enabled unless there is a deliberate reason to hide it; it remains browser-event-driven.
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


## 14. JEE / NEET question banks, PYQs and scoring

Use the native **Starlight Quiz** integration for every JEE Main, JEE Advanced and NEET question. Do not create a parallel exam-question UI or custom answer controls.

- Import `Quiz` and `QuizResults` from `starlight-quiz/components`. Each question must be its own `<Quiz>` block with a stable unique ID. Put its worked explanation after the answer list, separated by `---`; the plugin reveals it only after that question is submitted.
- Use the native task-list answer format: `[x]` marks each correct choice and `[ ]` marks each incorrect choice. Use multiple checked answers only when the actual question is multi-select.
- Numerical-entry questions use the native fill-in-the-blank syntax `[[answer]]`; put the complete numerical question before it and the worked solution after the separator. JEE Main 2027 Section B answers are entered as the nearest integer.
- Every page has exactly one `<QuizResults />) after the complete set of `<Quiz>` blocks. The native results panel is the main quiz result UI; do not replace it with a custom quiz, result tabs, tables or per-question scoring controls.
- The site-wide Starlight Quiz defaults enable `autoNumber` and `shuffle`. Do not hard-code a different answer order or rely on answer letters/positions in explanations.
- JEE Main and NEET UG use the native quiz outcomes to calculate a separate, compact raw-mark summary immediately below `<QuizResults />): +4 correct, −1 incorrect, 0 unanswered. The summary must derive `total`, `answered` and `correct` from the Starlight Quiz progress event/result state, not from a second question model or duplicated answer key.
- JEE Advanced marking varies by paper, section and question. Keep the native correctness results; do not invent an official raw score or claim that an all-or-nothing plugin result captures partial-credit rules. A question-specific practice rubric may be described in its explanation, but do not generate a misleading paper total.
- NEET has Physics, Chemistry and Biology, not Mathematics. Do not create NEET Maths pages or banks.
- Use the latest published official syllabus for the exam and identify its year on every bank page. Never present an unpublished syllabus year as current. JEE Main numerical-entry rules and rounding must follow the current NTA information bulletin.

### PYQs and high-probability practice

Every applicable JEE Main, JEE Advanced and NEET bank must contain a meaningful mixture of **verified Previous Year Questions (PYQs)** and **original high-probability exam-style practice**. Do not ship an all-original bank and call it a PYQ bank; do not satisfy coverage with one or two PYQs followed by filler.

- Target at least **three distinct verified PYQs and three distinct original probable questions per chapter/exam page** where that chapter is in the published syllabus and the available papers support that coverage. Add more when the chapter has a substantial PYQ history. If a chapter has fewer than three eligible questions in the relevant papers, state the limit and link the exact paper archive rather than inventing one.
- A verified PYQ must identify its exam, year, session/shift or paper, question number where available, and the official final answer-key source. For NEET, include the year and paper code/booklet code. Use the actual question's tested concept and conditions; a faithful, clearly labelled adaptation is acceptable, but do not claim a paraphrased variant is a verbatim transcription.
- Put a visible source label in the question stem, e.g. **Verified PYQ · JEE Main 2026 · 08 April, Shift 2 · Q…** and link the source label to the paper/question archive. Link the official final key separately when it is available.
- Original predictions and coaching-style practice must be labelled **Original probable practice — not a PYQ**. Base them on repeated syllabus concepts and observed paper patterns, not on unsourced claims that a question will appear.
- Never invent a year, session, shift, paper code, question number, exact wording, answer key or source URL. If the original paper or final key cannot be independently verified, classify the item as original exam-style practice instead of a PYQ.
- Recheck every PYQ's answer and explanation against the official final key and primary textbook. If a third-party archive is used to locate a paper, cite/link it as an archive only; do not imply it is the official key.
- Preserve source coverage notes and exam-eligibility notices. Linear Programming remains without a scored JEE Main bank when excluded by the published syllabus; a scope notice is better than fabricated questions.

## 15. Formula sheets and source hierarchy

- Maths follows Odisha Bureau Elements of Mathematics and labels CHSE scope versus textbook extensions.
- Physics and Chemistry follow NCERT. Chemistry is divided into Physical formulae, Organic IUPAC/reaction rules and Inorganic classifications/rules.
- Do not add formulae or reactions only because they appear in coaching material.

## 16. Diagrams and chapter assets

- Store assets under src/content/docs/topics/<subject>/<chapter>/assets/.
- Prefer original SVG for field lines, dipoles, apparatus and graphs. Downloaded assets need an identifiable permitted licence/source and attribution where required.
- Use descriptive filenames and alt text that states what is depicted and the relevant orientation/relationship.
- Mermaid is for process/classification flows, not spatial physics diagrams, apparatus, circuits or graphs.

## 17. KaTeX lint

- npm run check:katex scans Markdown/MDX expressions and compiles with the project's pinned KaTeX and mhchem.
- Skip fenced/inline code; detect unmatched delimiters and report TeX failures with file and line.
- Multiline displays use aligned or gathered. Alignment markers must be in valid alignment columns and outside subscripts/superscripts. Never use a line-leading equals sign.
- CI must run npm run check and npm run build. Do not claim success without successful runs.



## Blog and PWA notifications

- Use Starlight-N0ct **v1.5.1**. Keep the Blog integration enabled with the configured author ID `n0ctanedev`; blog content belongs in `src/content/docs/blog/`.
- Blog frontmatter must declare `title`, `description`, `date`, `authors: [n0ctanedev]`, relevant `tags`, and a concise `excerpt`.
- The public author identity is **N0ctane._.Dev** (The Dev Guy), linked to `https://github.com/n0ctanedev`. Use the GitHub profile picture URL `https://github.com/n0ctanedev.png`; do not create a duplicate local avatar.
- Register `blogSchema(context)` in the Starlight docs collection schema alongside `topicSchema`, so Blog frontmatter is validated by the actual plugin schema.
- Web Push uses the Cloudflare Worker under `cloudflare/pwa-push/` and the existing `public/sw.js`; import `public/n0ctane-notifications-sw.js` into that service worker. Do not register a second service worker.
- Push notifications are event-driven from the successful GitHub Pages deployment workflow webhook. **Never implement polling or a configurable polling interval.**
- Blog notifications use the public Blog RSS feed. Keep the `/memory-n0tes/` base path in the published site URL and ensure notification click-through URLs resolve to the correct post.
- The first Worker feed scan establishes a baseline. Do not promise or expect notifications for posts that existed before that initial scan.
- The Cloudflare Worker URL is public configuration only. Never commit `WEBHOOK_SECRET`, `VAPID_PRIVATE_KEY`, Cloudflare API tokens, or account credentials. Store secrets in Cloudflare/GitHub settings as documented in the PWA integration guide.
- Use the existing `public/favicon.svg` for PWA and notification imagery. Do not add generated `pwa-192.png` / `pwa-512.png` files or replace the existing manifest icon.
