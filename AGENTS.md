# Agent Instructions — Memory N0tes

## Project identity

- Repository: `n0ctanedev/Memory-N0tes`.
- Framework: Astro + Starlight.
- Theme: `@n0ctanedev/starlight-n0ct` (published package; do not copy its internals).
- Current collection: Class XII only.
- **Sidebar topics are subjects:** Physics, Chemistry and Mathematics.
- Selecting a subject changes the sidebar to that subject's chapter list.
- Chapters are not dropdown topics.
- No blog.

## Content architecture

- Chapter pages: `src/content/docs/<subject>/<chapter-slug>.md`.
- Exactly one Markdown file per complete chapter.
- Prefer plain `.md` for chapter notes; use MDX only for a genuine component requirement.
- Keep all chapter content and the final summary in the same file.
- Subject landing pages: `src/content/docs/<subject>/index.mdx`.
- Update the matching subject index when adding/removing a chapter.
- Follow NCERT-only rules in `GUIDELINE.md`; do not invent academic content.

## Starlight-N0ct

- Use the public `n0ct.config.mjs` API and `starlight(n0ctane(n0ctConfig))`.
- Keep `sidebar.topicDisplay: 'dropdown'`.
- Keep one topic per NCERT subject; each topic autogenerates its chapter sidebar from its directory.
- Blog must remain disabled. Do not add blog schema, collections, routes, navigation or posts.
- Preserve bundled integrations: basePath, keyboard notation, LLM actions, llms.txt, scroll-to-top, sidebar swipe, link validation and image zoom.
- Use theme components and native Starlight components before writing custom components or CSS.
- Keep custom CSS minimal and project-specific.

## Classes and versions

- Classes map to documentation versions, not subject topics.
- Class XII is the only populated class today.
- Do not create a fake archived class or duplicate Class XII to force a selector.
- Keep the versions content collection ready; versioning remains disabled until a genuinely distinct archived class exists.
- Before enabling versions, inspect the current Starlight-N0ct/starlight-versions API and archive workflow. Configure current/archive labels explicitly and test subject dropdowns across class versions.

## Formula code tabs

- Use the bundled Expressive Code syntax: `:::code-tabs{sync="..."}`.
- Keep only labelled fenced code blocks inside the directive.
- Use LaTeX for symbolic forms and text fences for units/conditions where useful.
- Group only meaningful variants of one formula: equivalent forms, units, sign conventions, assumptions or special cases.
- Avoid custom tab JS/components.

## Quality and workflow

- Preserve a single source file per chapter and stable slugs.
- Do not hardcode deployment URLs in content; use Astro's configured base path and N0ctane basePath integration.
- Run `npm run check` and `npm run build` before considering changes complete.
- Never claim a check/build passed unless it was actually run.
- Keep dependencies aligned with the current Starlight-N0ct package requirements.
