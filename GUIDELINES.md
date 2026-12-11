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
- The \`boards-questions.md\` page contains only direct questions printed in Elements in-text examples and exercise sets, with original chapter/exercise/question numbering and a complete worked solution. Never use adapted, reworded, invented, coaching or exercise-pattern variants there. Do not copy entire published exercise sets or answer keys; use a verified textbook source locator where reproducing the full prompt is not appropriate.

### Physics, Chemistry and Biology — NCERT baseline; CHSE board-question authority

- For chapter overviews, general MCQs, explanations and foundational reference material, use the relevant **official NCERT Class XII textbook** as the normal academic baseline. Preserve its definitions, terminology, notation, formulae, assumptions, conditions, examples, diagrams and classifications where applicable.
- This NCERT baseline is **not an eligibility restriction for the Boards Questions page**. Physics, Chemistry and Biology boards questions must follow the CHSE Odisha syllabus and actual CHSE examination style. A genuine CHSE question or a valid CHSE-syllabus topic must not be rejected merely because it is absent from, worded differently in, or treated differently by NCERT.
- Use verified CHSE Odisha previous-year questions (PYQs) first. Where verified PYQs do not adequately cover a chapter or topic, add original questions that follow the applicable CHSE syllabus and the official question pattern for the relevant examination year. Label original practice clearly; never present it as a PYQ.
- For answers, verify the expected knowledge against the applicable CHSE syllabus and reliable academic sources. NCERT may be used as a cross-check, but it must not silently narrow the CHSE syllabus or be treated as the sole source of eligible board questions.
- Do not substitute CBSE questions, JEE/NEET questions, coaching-module questions or another state's board questions for CHSE PYQs. Such material may not be relabelled as CHSE material.
- For Biology, preserve the paper's actual section identity (Botany or Zoology) and the chapter/topic mapping. Do not assume the two sections use the same paper code, question numbering or marks.
- Record the applicable syllabus year, examination year and question-pattern notification whenever they affect scope or format. Do not assume an old pattern or mark distribution remains current.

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

## 5. Mathematics and chemical notation — strict KaTeX

Starlight-N0ct KaTeX and mhchem are enabled project-wide. This section is a hard authoring contract, not a style suggestion.

- Use KaTeX for **every mathematical expression**, including a single variable, number with a unit, exponent, inequality, subscript, vector, chemical species, reaction, option, table cell, diagram label where supported, and worked step.
- Use **only single-dollar delimiters**. Inline: \`$a^2+b^2=c^2$\`. Display: a single \`$\` on a line by itself before and after the expression. Do not use \`\\(...\\)\`, \`\\[...\\]\`, \`$$...$$\`, HTML math wrappers or mixed delimiter styles.
- Never leave LaTeX commands such as \`\\frac\`, \`\\sqrt\`, \`\\Delta\`, \`\\ce\`, \`\\mathrm\` or \`\\boxed\` as plain text outside math delimiters.
- Do not use Unicode lookalikes to imitate mathematical notation where KaTeX can represent the expression. Keep prose words outside math; put all symbols and operators inside math.
- Use valid KaTeX syntax, balanced braces, supported environments and explicit multiplication/units where ambiguity is possible.
- Chemical formulae, ionic charges, equations, reaction arrows, equilibrium arrows, state symbols and conditions must use mhchem **inside** math delimiters, e.g. \`$\\ce{2H2 + O2 -> 2H2O}$\`.
- Use the primary textbook's notation consistently: Elements for Mathematics; NCERT for Physics, Chemistry and Biology. Define non-obvious symbols and state units, sign conventions, assumptions and domains.
- A display containing several algebraic steps must use \`\\begin{aligned}...\\end{aligned}\` or \`gathered\`; separate rows with \`\\\\\` and use valid \`&\` alignment columns. Do not start a row with a bare equals sign. Never nest math environments.
- Use \`\\boxed{...}\` to highlight a final result in a derivation or solution. Do not box every intermediate step in ordinary notes.

### Formula-sheet boxing — mandatory

Every actual formula/rule/equation on **all five formula-sheet pages** must be visually boxed using KaTeX \`\\boxed{...}\`: the three subject-level sheets and the two chapter-level Mathematics sheets. One formula per box; do not place an entire section or unrelated formula list inside one box. For aligned formula groups, box each row separately. Keep headings, symbol definitions, explanatory notes and caveats outside the boxes. Chemical reactions on the Chemistry sheet also receive their own box around the mhchem expression.

### KaTeX authoring example

\`\`\`md
Inline: The field is $\\boxed{E=F/q_0}$.

$
\\begin{aligned}
v&=\\boxed{\\frac{ds}{dt}}\\\\
a&=\\boxed{\\frac{dv}{dt}}=\\boxed{\\frac{d^2s}{dt^2}}
\\end{aligned}
$

Chemical equation: $\\boxed{\\ce{2H2 + O2 -> 2H2O}}$
\`\`\`

### KaTeX correctness checklist

- [ ] Only single-dollar inline/display delimiters are used.
- [ ] Every math span compiles with the repository's pinned KaTeX and mhchem.
- [ ] No raw TeX command remains outside a math span.
- [ ] No unmatched, nested or doubled dollar delimiter remains.
- [ ] Every formula-sheet formula is individually boxed.
- [ ] Every chemical expression uses mhchem and remains inside dollar delimiters.
- [ ] Multiline algebra uses valid aligned/gathered rows, with no leading equals sign.
- [ ] Production build and the dedicated KaTeX check both pass.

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

## 9. Boards Questions — Elements-only Mathematics; CHSE PYQs + practice for other subjects

The \`boards-questions.md\` page follows a **different source rule by subject**. Do not apply a single textbook-only rule to all four subjects.

### Mathematics — direct Elements textbook questions only

- Use only questions actually printed in the Odisha State Bureau's *Higher Secondary (+2) Elements of Mathematics* Class XII textbook: in-text examples/questions and end-of-exercise questions.
- Preserve the original consolidated-edition chapter number/title, exercise or section, and printed question number. Part I / Part II are locating aids for the same textbook content, not alternate question sources.
- Every item must identify its exact printed source locator. Include a page number only when checked against the edition being used.
- Give a complete, independently checked worked solution immediately after the question or source locator. Preserve all given data, notation, conditions and subparts.
- Do **not** add CHSE PYQs, original board-style questions, adapted/reworded variants, coaching questions, number-swapped questions or questions merely inspired by an Elements exercise to the Mathematics Boards Questions page.
- If an Elements question cannot be verified against the printed book, leave it out and mark extraction as pending. Do not fill gaps with invented textbook questions.

### Physics, Chemistry and Biology — verified CHSE PYQs first, then original CHSE-pattern practice

These pages are **not limited to NCERT textbook questions**. Their scope is the applicable CHSE Odisha +2 syllabus and the actual CHSE question style. Questions may test prescribed CHSE content even when the same question or treatment does not appear in NCERT.

#### Source priority and verification

1. Check the Odisha Government's [Sikhya Jyoti — CHSE Question Papers portal](https://sikhyajyoti.odisha.gov.in/menuInternalPage/question-paper) first.
2. Check the [official CHSE Odisha syllabus and notifications](https://chseodisha.nic.in/syllabus/) and the latest applicable CHSE question-pattern / examination notification. Use the syllabus and pattern for the student's relevant registration cohort and examination year.
3. Check official CHSE-hosted model papers, question papers and answer-key material where available.
4. If an official file cannot be retrieved, a reputable third-party archive may be used to locate a scan. Verify the scan's printed CHSE heading, examination/year, subject, paper or section, set/code and question numbering. Cite the archive as the host of the copy; do not describe a third-party-created worksheet as an official paper.

A question is a **verified CHSE PYQ** only when the underlying question paper can be identified and checked. A model/sample paper is not automatically a PYQ: label it as an official CHSE model/sample paper, separately from an actual past examination question.

#### Verified CHSE PYQ entries

- Label each question **Verified CHSE PYQ** and record every available identifier: examination name, year, Annual / Supplementary status, subject, paper or section, set/code, printed question number and marks.
- Link directly to the paper or to the exact archive record. Record page number only when visible and verified. Do not invent missing metadata.
- Preserve the original question's intent, conditions, values, diagrams, subparts and expected response type. Clearly mark any shortened or paraphrased prompt as a paraphrase; do not call it verbatim.
- Verify each solution independently. Use an official final key or marking scheme when one exists; otherwise note that the worked solution is independently prepared and not an official answer key.
- Never label a CBSE question, another board's paper, a coaching question, an unverified memory-based question or an original practice question as a CHSE PYQ.

#### Original CHSE-pattern practice

- After adding available verified PYQs, fill meaningful chapter/topic coverage gaps with **original CHSE-pattern practice — not a PYQ**.
- Base every original item on the current applicable CHSE syllabus and the latest applicable official CHSE question pattern. It does not have to be copied or adapted from NCERT, but the tested knowledge must be within the CHSE syllabus.
- Match the question form, command wording, marks, expected answer depth and difficulty shown by the applicable CHSE pattern and authenticated papers. Do not impose generic 2-mark / 3-mark / 5-mark categories unless the applicable pattern actually uses them.
- Mark every original item visibly **Original CHSE-pattern practice — not a PYQ**. Do not call it predicted, guaranteed, repeated or high-probability; do not imply that it appeared in an examination.
- Keep PYQs and original practice in visibly separate sections. Never mix their labels, source notes or counts. There is no fixed quota: include as many verified PYQs as the available papers support, then add only distinct practice questions needed for syllabus and question-type coverage.
- Do not duplicate a question merely by changing numbers, names or option order. Every item must test a distinct concept, inference, condition, explanation, diagram, comparison, derivation or calculation pattern appropriate to CHSE.
- For Biology, preserve Botany / Zoology identity and the exact section, paper and source metadata shown on the paper. Do not merge or relabel section-specific questions.

#### Answer quality and restrictions

- Give a complete, independently checked answer immediately after each question. Match the expected board mark level: concise where the paper expects a short response, and sufficiently developed for long answers, derivations and numericals.
- For numericals, show given data, required quantity, the governing relation, substitution, calculation and final result with units. For diagrams, include readable labels and the relationships asked by the question.
- Keep mathematical and chemical notation correct and use KaTeX / mhchem under Section 5. Preserve sign conventions, units, reaction conditions and biological labels.
- Use the current CHSE syllabus to decide eligibility. NCERT is a useful academic cross-check, **not a filter** for whether a Physics, Chemistry or Biology question belongs on this page.
- Never invent a past-paper year, session, set, code, question number, marks, wording, key or source URL. If a source cannot be verified, classify the question as original CHSE-pattern practice or leave it out.
- Do not reproduce complete question papers, complete answer scripts or entire textbook exercise sets. Keep question-level source attribution and reproduce only the material needed for the study note.

## 10. Subject-specific standards

### Chemistry

- Preserve chemical formulae, charges, reaction conditions, catalysts, state symbols and equilibrium arrows.
- Distinguish definitions, assumptions, idealisations, approximations and limiting cases.
- For overviews and general MCQs, keep mechanisms, intermolecular interactions, graphs, reaction sequences and structure/property relationships within the NCERT baseline. Boards Questions may include any such material that is in the applicable CHSE syllabus or a verified CHSE paper, even when NCERT does not cover it.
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

- For overviews and general MCQs, prioritise labelled structures, locations, functions, stages, cycles, sequences, inputs/outputs, comparisons and NCERT terminology. For Boards Questions, follow CHSE paper wording and syllabus scope, including valid Botany/Zoology material not found in NCERT.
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

The project uses the published `@n0ctanedev/starlight-n0ct` v1.2.x API.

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

- [ ] Academic statements are traceable to the correct source: Elements + current CHSE syllabus for Maths; NCERT as the normal academic baseline for Physics/Chemistry/Biology notes; CHSE syllabus and verified papers for their Boards Questions pages.
- [ ] Mathematics Boards Questions contain only verified, direct Elements textbook questions.
- [ ] Physics/Chemistry/Biology Boards Questions separate verified CHSE PYQs from clearly labelled original CHSE-pattern practice; neither section is restricted to NCERT questions.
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

- Maths follows Odisha Bureau *Elements of Mathematics* and labels CHSE scope versus textbook extensions.
- Physics and Chemistry follow NCERT. Chemistry is divided into Physical formulae, Organic IUPAC/reaction rules and Inorganic classifications/rules.
- Every formula or reaction on the five formula-sheet pages must be individually boxed with KaTeX \`\\boxed{...}\`; never box an entire unrelated list as one item.
- Do not add formulae or reactions only because they appear in coaching material.
- Keep symbol definitions, validity conditions, units and caveats adjacent to their corresponding boxed formula without placing explanatory prose inside the box.

## 16. Diagrams and chapter assets

- Store assets under src/content/docs/topics/<subject>/<chapter>/assets/.
- Prefer original SVG for field lines, dipoles, apparatus and graphs. Downloaded assets need an identifiable permitted licence/source and attribution where required.
- Use descriptive filenames and alt text that states what is depicted and the relevant orientation/relationship.
- Mermaid is for process/classification flows, not spatial physics diagrams, apparatus, circuits or graphs.

## 17. KaTeX lint

- \`npm run check:katex\` scans **all Markdown and MDX files** under \`src/content/docs\`, excluding fenced and inline code, and compiles every math span with the project's pinned KaTeX and mhchem.
- Accept only single-dollar delimiters; report legacy \`\\(...\\)\` / \`\\[...\\]\`, \`$$\`, unmatched delimiters and raw TeX commands outside math.
- Multiline displays use aligned or gathered. Alignment markers must be in valid columns and outside subscripts/superscripts. Never use a line-leading equals sign.
- The content check must ensure all five formula sheets have every formula individually boxed; Mathematics Boards Questions follow the Elements-only rule; and Physics/Chemistry/Biology Boards Questions separate verified CHSE PYQs from original CHSE-pattern practice.
- CI must run \`npm run check\` and \`npm run build\`. Do not claim success without successful runs.
