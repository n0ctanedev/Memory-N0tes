# Agent Instructions — Memory N0tes

## Project identity

- Repository: `n0ctanedev/Memory-N0tes`.
- Framework: Astro + Starlight.
- Theme: `@n0ctanedev/starlight-n0ct`; use its published API/components.
- Current class: Class XII only.
- Sidebar topic dropdown = subjects: **Maths, Physics, Chemistry, Biology**.
- Selecting a subject switches the sidebar to that subject's chapter groups.
- No blog.

## Required content tree

All subject content must live under `src/content/docs/topics/`.

```text
topics/
├── maths/index.md
├── phys/index.md
├── chem/index.md
└── biology/index.md
``

Each subject index is followed by collapsible chapter directories:

```text
topics/chem/
├── index.md
└── solutions/
    ├── index.md
    ├── derivations.md
    └── questions.md
```

Use the same three-file chapter folder pattern for every chapter:
- `index.md`: complete compact notes, including final condensed summary at bottom.
- `derivations.md`: important derivations.
- `questions.md`: MCQs and written/reasoning questions.

Do not create separate blog routes or split the main chapter overview notes across multiple files.

## Sidebar configuration

- Use `sidebar.topicDisplay: 'dropdown'`.
- Configure one subject topic per directory: `maths`, `phys`, `chem`, `biology`.
- Subject topic contains its subject Overview link and chapter groups.
- Each chapter group uses native Starlight `collapsed: true`.
- Chapter child order: Overview, Derivations, Questions.
- All chapter groups must start collapsed.
- Keep topic IDs stable and equal to subject slugs.
- When a chapter is added/renamed/removed, update both the subject `index.md` and its entries in `n0ct.config.mjs`.

## Academic content policy

- Follow `GUIDELINES.md` exactly.
- Official NCERT Class XII textbook is the only content source.
- Do not infer facts or fill source gaps from memory/web/coaching notes.
- Use compact clauses, formulas, rules, tables, graphs and diagrams. No textbook paragraphs.
- Never claim a chapter is complete while any required part is missing.

## Formula tabs and question banks

- Formula variants use Starlight-N0ct/Expressive Code syntax: `:::code-tabs{sync="..."}`.
- Formula tabs are only for useful variants/units/conditions of the same formula.
- MCQs: 20–30 non-redundant questions; Question tab contains stem/options, Answer tab contains correct option and explained reasoning.
- Written/reasoning/2–3 mark questions: Markdown question subheading followed by a normal fenced answer code block. Never use tabs for these.
- Use stable unique sync identifiers per MCQ.

## Starlight-N0ct configuration

- Use `starlight(n0ctane(n0ctConfig))`.
- Keep useful integrations enabled: basePath, kbd, llmsTxt, scrollToTop, llmActions, sidebarSwipe, linksValidator and imageZoom.
- Keep announcement and blog disabled.
- Preserve theme-supplied components and theme presets; keep custom CSS minimal.
- Classes map to Starlight documentation versions, not sidebar topics. Do not enable versioning or fabricate a Class XII archive while only one class exists. Enable native versioning after another distinct class is available.

## CI and workflow

- GitHub Actions must validate pull requests and deploy only from `main`.
- On `pull_request`, checkout `${{ github.event.pull_request.head.sha }}` explicitly; do not checkout the synthetic merge ref (the current CI failure was caused by GitHub's unavailable PR merge SHA).
- Do not use npm cache unless a lockfile is committed.
- Run `npm run check` and `npm run build`; never claim they pass without actual successful output.
- Keep deployment base path set to `/Memory-N0tes` for GitHub Pages.
