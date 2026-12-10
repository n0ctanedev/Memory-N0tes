# Agent Instructions — Memory N0tes

## Project

- Repository: `n0ctanedev/memory-n0tes`.
- Framework: Astro 7 + Starlight.
- Theme: published `@n0ctanedev/starlight-n0ct` v1.3.0.
- Academic source: Odisha CHSE syllabus + Bureau's Elements of Mathematics Part I/II for Maths; official NCERT Class XII textbooks for Physics, Chemistry and Biology.
- Subject dropdown: Maths, Physics, Chemistry, Biology.
- No Blog; announcement remains disabled.
- Follow `GUIDELINES.md` as the content-authoring contract.

## Content tree

All study pages live under `src/content/docs/topics/`.

- Maths, Physics and Chemistry chapters: `index.md`, `mcqs.mdx`, `derivations.md`, `important-questions.md`.
- Biology chapters: `index.md`, `mcqs.mdx`, `diagrams-and-processes.md`, `important-questions.md`.
- Subject root indexes remain in `topics/{maths,phys,chem,biology}/index.md`.
- Never create the legacy combined `questions.md` for a migrated chapter.

Sidebar order for Maths, Physics and Chemistry: Overview → MCQs → Derivations → Important Questions.
Biology: Overview → MCQs → Diagrams & Processes → Important Questions.
All chapter groups use native Starlight `collapsed: true`.

## Academic authoring rules

- For Maths, read the relevant Elements chapter and latest applicable CHSE/rationalised syllabus first; use NCERT only as a secondary cross-check. For Physics, Chemistry and Biology, read the relevant official NCERT section.
- Do not use coaching content, answer-key websites or memory to fill academic gaps. Use official syllabus/textbooks as authority.
- Preserve the primary textbook's terminology, notation, scope, conditions, examples, figures and assumptions.
- Write compressed revision notes, not textbook prose.
- Use KaTeX for mathematical notation and mhchem `\\ce{...}` for chemical species/reactions.
- Use single-dollar delimiters for inline and display KaTeX expressions per the N0ct v1.3.0 docs.
- For multiline display maths, never rely on raw newlines or a line beginning with `=`. Use `\\begin{aligned}` with `\\` row separators and `&=` alignment; use `gathered` for centred rows. Do not split `\\boxed{...}` across raw lines.
- Use Mermaid diagrams selectively and choose compact layouts: `flowchart TB` for short hierarchies, `flowchart LR` for long sequences, and `mindmap` for broad classifications with many branches. Split or simplify diagrams that become tiny at article width.
- Mermaid fences are allowed. A short `text` fence is also allowed only for a single high-value memory cue; Expressive Code wrapping is enabled globally. Never use code fences for formulae, written answers or paragraphs.
- Never use Expressive CodeTabs or `:::code-tabs`.
- The chapter map on Overview must link to real section headings.
- MCQs use one `Quiz` from `starlight-quiz/components` per question, inside native Starlight `Tabs` / `TabItem` groups. Each Quiz must have an explicit stable unique `id` such as `<chapter>-q01`; never rely on the untitled fallback ID. Use `autoNumber={true}` and retain the single-choice `autoSubmit` default.
- Add exactly one `QuizResults` after the whole bank, outside the individual tab groups.
- Starlight Quiz saves submitted answers in browser `localStorage` by page path + Quiz ID. Readers may leave questions unanswered and resume later in the same browser. Unique IDs are required so questions are counted and stored independently.
- No fixed MCQ count. Maximise distinct core coverage without duplicates or superficial number substitutions. Order from foundational to challenging.
- Optional More tabs are only for useful extra reasoning, common mistakes or traps.
- Derivation pages use question subheadings and show the actual steps.
- Important Questions pages have a quick index at the top; derivation questions link to the exact derivation heading; every other question has a complete Markdown/KaTeX answer. Maths also has a distinct, fully solved Tricky Questions — Elements section, with non-core syllabus extensions labelled.
- Biology uses a Diagrams & Processes page instead of a forced derivations page.

## Starlight-N0ct v1.3.0

- `n0ct.config.mjs` is the public N0ct config.
- Use `starlight(n0ctane(n0ctConfig))`.
- Use `n0ctaneAstro(n0ctConfig)` for KaTeX and Mermaid. It must be spread into Astro's integrations array before Starlight.
- Keep `integrations.katex`, `integrations.mermaid`, `integrations.quiz` enabled.
- Enable `integrations.pwa: {}`. Commit the base-path-relative manifest, 192px/512px PNG icons, scoped service worker and offline fallback under `public/`. The install button appears only after the browser dispatches `beforeinstallprompt`.
- Keep N0ct's existing useful plugins: basePath, kbd, llmsTxt, scrollToTop, llmActions, sidebarSwipe, linksValidator and imageZoom.
- Keep blog and announcement disabled.
- Pin KaTeX using `overrides.katex` and `resolutions.katex` at `^0.19.1`.
- Ensure `starlight-quiz` is a direct project dependency for its MDX component imports.
- Regression check: any MDX file containing Quiz components must have one explicit unique ID per Quiz and exactly one QuizResults after the final Quiz.
- Configure Expressive Code `defaultProps.wrap: true` in `astro.config.mjs`; do not mistake this fallback for permission to place code blocks in notes.
- Keep `SITE_URL=https://n0ctanedev.github.io` and `BASE_PATH=/memory-n0tes` unless deployment ownership changes.
- Do not enable versioning until a separate genuine class/archive exists.

## Navigation and validation

- When adding or migrating a chapter, update its subject index and `n0ct.config.mjs`.
- Update `scripts/check-content.mjs` when the canonical chapter structure changes.
- A chapter must have all four canonical pages for its subject type, each with title and description frontmatter.
- Reject leftover `questions.md` files in migrated chapters.
- Validate MDX imports and page paths; do not accept broken chapter map or quick-index links.
- Use root-relative internal links (for example `/topics/chem/solutions/derivations/#heading-id`), not relative `./` or `../` page links. The N0ct base-path integration prefixes root-relative links for GitHub Pages; the links validator rejects relative links.
- Keep placeholders explicit when a chapter has not yet been authored; never imply that placeholder content is complete.

## CI and GitHub workflow

- Validate every pull request with `npm run check` and `npm run build`.
- Deploy only from pushes to `main`.
- The repository uses Git SHA-256 object format. Initialise Actions Git with `git config --global init.defaultObjectFormat sha256` before checkout.
- On pull requests, checkout the PR head branch from `github.event.pull_request.head.repo.full_name` and `github.event.pull_request.head.ref`; do not depend on the synthetic merge ref.
- Do not enable npm cache without a committed lockfile.
- Never claim a check passes until its actual Actions result is successful.
- Do not merge PRs unless the user explicitly asks.
