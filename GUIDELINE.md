# Memory N0tes — Note Authoring Guideline

This is the source of truth for every chapter note in this repository.

## Scope and source

- Current collection: **Class XII — Physics, Chemistry and Mathematics**.
- Primary and exclusive content source: the relevant official **NCERT Class XII textbook**.
- Do not import coaching-module content, web facts, unsupported shortcuts or unverified examples.
- Keep NCERT terminology, meanings, symbols, equations, conditions and scope accurate.
- If a point cannot be verified in the NCERT source, flag it; do not guess.
- JEE relevance may be marked only for NCERT-supported material.

## One chapter = one Markdown file

- Each complete chapter lives in exactly one `.md` file under its subject directory.
- Never split a chapter into multiple pages or a separate summary file.
- Keep the complete chapter notes and its fully condensed summary in the same file.
- Subject index pages are navigation pages, not chapter notes.

## Content style

Prioritise formulas/equations, laws/rules, properties, standard results, conditions, assumptions, sign conventions, units, graphs, diagrams, exceptions, special cases and NCERT facts.

**No textbook paragraphs.** Use short clauses, symbols, equations, arrows, compact tables and labelled diagrams. Definitions only when necessary, written as clauses rather than explanatory prose. No introductions, storytelling, generic advice, repeated explanations or long worked solutions. Every line must carry revision value.

## Compression

- Aim for the **fewest readable pages possible** in PDF/export form.
- No fixed page limit. Dense chapters (especially organic chemistry) may need more pages.
- Use multi-column tables, concise headings, compact diagrams and notation.
- Avoid blank areas, oversized headings, decorative spacing and filler.
- Never shrink text to illegibility or omit examinable content to force a lower page count.
- Target glanceable revision: formulas, rules, conditions and graphs should be findable immediately.

## Formula code tabs

Use Starlight-N0ct's Expressive Code tabs for useful variants of the same formula: equivalent forms, SI/CGS units, sign conventions, assumptions or special cases.

````md
:::code-tabs{sync="unique-formula-id"}

```latex label="Molarity"
M = \\frac{n}{V}
```

```text label="In terms of mass"
M = \\frac{w}{M_m V}
```

```text label="Unit"
mol L^{-1}
```

:::
````

- Use a unique `sync` key and concise tab labels.
- Keep only labelled fenced code blocks inside `:::code-tabs`.
- Prefer `latex` for symbolic forms and `text` for units/conditions.
- Do not group unrelated formulas or create tabs for a single value with no useful variant.

## Tables, graphs and diagrams

- Prefer tables to prose for comparisons, trends, classifications, properties and cases.
- Keep labels terse; align symbols and units.
- Include important NCERT graphs/diagrams required for recall.
- Label axes, units, curves, intercepts, slopes, asymptotes and trends where relevant.
- Use compact flowcharts, reaction maps, circuit/ray/field diagrams, particle sketches, geometry figures, sign charts and formula maps.
- No decorative images; never distort scientific meaning.

## Subject emphasis

**Physics:** formulae with symbol meanings, SI units and conditions; laws; vector/scalar relations; sign conventions; derivation chains; limiting cases; graphs; circuit, ray, field and device diagrams.

**Chemistry:** equations, reactions, reagents/conditions/products, formulae, units, trends, exceptions, structures, named effects and compact property tables. Organic chapters may need additional pages to preserve complete reaction coverage.

**Mathematics:** identities, formulas, theorems/results, domain/range, conditions, cases, derivatives/integrals, transformations, graphs, sign charts and concise method cues.

## Colour semantics

Use the dark N0ctane palette and these stable semantic meanings in notes/PDF exports:

| Colour | Meaning |
|---|---|
| Teal | Definitions, laws and terminology |
| Blue | Formulae, equations and constants |
| Purple | NCERT-supported JEE relevance |
| Amber | Exceptions, traps and conditions |
| Green | NCERT examples and applications |
| Cyan | Graphs, diagrams and relationships |

Use strong contrast. Colour reinforces labels; it never replaces them.

## Chapter summary

The summary is the **final section of the same chapter file**. Include only the condensed formula bank, laws/rules, conditions, key trends, exceptions, graph cues and essential results/cases. No explanation and no new content.

## Completion checklist

- [ ] All NCERT chapter topics represented.
- [ ] Every core formula/result included.
- [ ] Symbols, units, assumptions and conditions checked.
- [ ] Exceptions and special cases checked.
- [ ] Important graphs/diagrams included and labelled.
- [ ] Chemical equations/products/conditions verified.
- [ ] No textbook paragraphs, filler or repeated explanations.
- [ ] Formula tabs useful, labelled and synchronised.
- [ ] Summary at the end of the same file.
- [ ] Page builds without warnings or broken links.
