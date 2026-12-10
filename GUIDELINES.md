# Memory N0tes — Content & Notes Guideline

Authoritative specification for all Class XII notes in this repository.

## 1. Subject and class structure

- Current class: **Class XII**.
- Sidebar dropdown topics are **subjects**, not chapters: Maths, Physics, Chemistry, Biology.
- Selecting a subject switches the sidebar to that subject's chapter groups.
- Content root: `src/content/docs/topics/`.
- Subject directory slugs: `maths`, `phys`, `chem`, `biology`.
- Every subject has an `index.md` overview at its root.

## 2. Chapter folder structure

Every chapter is a collapsible folder in its subject sidebar.

```text
topics/
├── maths/
│   ├── index.md
│   └── <chapter>/
│       ├── index.md       # complete compact chapter notes + final summary
│       ├── derivations.md # important derivations
│       └── questions.md   # MCQs + written questions
├── phys/
│   ├── index.md
│   └── <chapter>/
│       ├── index.md
│       ├── derivations.md
│       └── questions.md
├── chem/
│   ├── index.md
│   └── <chapter>/
│       ├── index.md
│       ├── derivations.md
│       └── questions.md
└── biology/
    ├── index.md
    └── <chapter>/...
```

- `index.md` inside a chapter folder is the **Overview** and contains the complete compact chapter notes.
- `derivations.md` contains only important derivations.
- `questions.md` contains the chapter question bank.
- Do not split the overview notes into multiple files.
- The final ultra-condensed chapter summary belongs at the very end of the chapter's `index.md`.
- Add or remove chapter folders and update the matching subject index plus `n0ct.config.mjs` sidebar entries.

## 3. Sidebar behaviour

- Use Starlight-N0ct's native subject dropdown: one topic per subject.
- Each chapter is a native Starlight sidebar group with `collapsed: true`.
- Child links are ordered: Overview → Derivations → Questions.
- All chapter groups must be collapsed on the initial page load.
- Do not make individual chapter pages top-level dropdown topics.
- Preserve the subject overview link at the top of each subject sidebar.

## 4. Source of truth

- **Only official NCERT Class XII textbooks** for the relevant subject are authoritative.
- No coaching modules, websites, unsupported shortcuts, or external facts.
- Preserve NCERT definitions, terminology, equations, notation, assumptions, conditions, examples and scope.
- Do not infer missing textbook content. Flag uncertain or absent points instead.
- JEE relevance tags may only mark NCERT-supported content; they do not permit additions beyond NCERT.

## 5. Note style — compressed, not explanatory

Prioritise: formulae, equations, laws, rules, properties, standard results, conditions, assumptions, sign conventions, units, constants, exceptions, special cases, graphs, labelled diagrams and NCERT examples/facts.

- No textbook paragraphs.
- Definitions only when necessary; write as short clauses, not full explanatory paragraphs.
- Use compact symbols, equations, arrows, fragments, tables and labelled diagrams.
- No chapter introductions, storytelling, motivational text, generic advice, repeated explanations or long worked examples.
- Every line must provide revision value.
- Compress aggressively while preserving every examinable NCERT point and readability.
- Use the fewest pages possible; no fixed page count. Dense organic chapters may need more pages.
- Fill available page area with relevant information. Never add filler or shrink text to illegibility.

## 6. Overview page requirements

The chapter `index.md` must contain:
- compact concept/definition clauses;
- all core formulas/equations and standard results;
- variables, units and validity conditions;
- laws, rules, properties, trends and exceptions;
- important graphs, diagrams and their interpretations;
- essential NCERT facts/examples;
- a fully condensed summary at the very end.

Do not duplicate the derivation collection or question bank in the overview.

## 7. Formula code tabs

Use Starlight-N0ct's Expressive Code tabs for useful variants of the **same formula**: equivalent forms, units, sign conventions, assumptions, conditions or special cases.

````md
:::code-tabs{sync="chem-sol-molarity"}

```latex label="Molarity"
M = \frac{n}{V}
```

```latex label="Mass form"
M = \frac{w}{M_m V}
```

```text label="Unit"
mol L^{-1}
```

:::
````

Rules:
- Each tab group needs a unique stable `sync` identifier.
- Use short descriptive tab labels.
- Keep only labelled fenced code blocks inside `:::code-tabs`.
- Prefer `latex` for formulae and `text` for units/conditions where useful.
- Do not tab a single formula when no useful variant exists.
- Do not combine unrelated formulas in one tab group.

## 8. Derivations page

`derivations.md` contains only important NCERT-supported derivations:
- short title for each derivation;
- starting law/definition/assumption;
- essential mathematical steps in correct order;
- final result/formula;
- validity conditions and units where needed.

Avoid prose explanations between algebraic steps. Do not invent derivations absent from the source.

## 9. Questions page — exact format

Target **20–30 distinct core MCQs** per chapter, with a meaningful spread of concepts. Do not create near-duplicate questions just to reach the count.

Each MCQ is one synchronised two-tab block:
- **Question** tab: question stem + all options (A–D).
- **Answer** tab: correct option + properly explained reasoning, including why the result follows from NCERT concepts. Explanations should be clear, not just an answer letter.

Example:

````md
:::code-tabs{sync="chem-sol-mcq-01"}

```text label="Question"
Q1. Which concentration term is independent of temperature?
A. Molarity
B. Molality
C. Volume percentage
D. Mass by volume percentage
```

```text label="Answer"
B. Molality.

Explanation: Molality is amount of solute per kilogram of solvent. It depends on masses, which do not change with temperature. Molarity depends on solution volume and can change with temperature.
```

:::
````

After MCQs, add reasoning questions and 2/3-mark written questions:
- each question is a Markdown subheading;
- answer follows in a **normal code block**, not a code-tab group;
- answer must be properly explained with the key reasoning/steps, not merely a final value;
- keep written answers focused and exam-appropriate.

Do not use tabbed blocks for written/reasoning questions. Do not include unsupported facts or out-of-syllabus material.

## 10. Visual and colour system

- Site default: dark N0ctane theme.
- Use compact, high-contrast tables and diagrams.
- Teal: definitions/laws; blue: formulas/equations; purple: NCERT-supported JEE focus; amber: exceptions/traps/conditions; green: NCERT examples/applications; cyan: graphs/diagrams/relationships.
- Colour reinforces labels; never rely on colour alone.
- Prefer useful vector diagrams/graphs over decorative images.

## 11. Chapter completion checklist

- [ ] Overview is a complete compressed chapter note.
- [ ] Final summary is at the end of the Overview.
- [ ] Important NCERT derivations are complete and correct.
- [ ] 20–30 distinct MCQs use Question/Answer code tabs.
- [ ] MCQ answers include proper explanations.
- [ ] Reasoning and 2/3-mark questions use heading + normal code block answers.
- [ ] All formulas have symbols, units and conditions.
- [ ] Important graphs, diagrams, exceptions and special cases are present.
- [ ] No textbook paragraphs, filler or unsupported additions.
- [ ] Sidebar chapter group is collapsed by default.
- [ ] All links, headings, code tabs and Markdown render correctly.
