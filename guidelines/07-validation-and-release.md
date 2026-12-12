# 7. Validation and pull requests

## Content review

Before a PR, confirm:

- Only the requested chapter was edited, except for necessary shared infrastructure/sidebar registration.
- Academic source and applicable syllabus were followed.
- Every mathematical expression uses valid single-dollar KaTeX delimiters; no raw TeX commands remain outside math.
- Chemical species/reactions use mhchem inside KaTeX.
- Formula sheets box only final formulas/results; setup, conditions, conventions, case labels and intermediate steps remain unboxed. Each boxed display result is preceded by `<!-- formula-result -->`, and the validator checks each marked result rather than every mathematical expression.
- Distinct formula variants/cases are separated by blank lines and are not crammed into one dense display.
- Derivations show reproducible steps and assumptions.
- Diagrams are accurate, labelled, legible, use meaningful alt text and are stored in the chapter's assets/ directory when external SVG assets are used.
- JEE Main and JEE Advanced have received a documented graph/diagram-source audit; preserve real PYQ figures and include original, clearly labelled graphical Practice questions wherever the subject supports them.
- Each chapter has a distinct required rapid chapter recap under 30 minutes and a distinct required 60–90-minute full chapter one-shot. Optional slots are a focused 15–20-minute subtopic recap and a 120–150-minute extended one-shot. The actual runtime is shown on the right of each tab label in minutes. Missing required slots are reported as outstanding; duration bands and the source/teacher whitelist are never relaxed.
- Video titles, channels, teachers, language, accessibility and chapter scope are verified. Any unavailable duration tier or curriculum mismatch is disclosed, not hidden.
- Boards Questions begins with a section index, contains at least **30 distinct numbered questions**, and supplies complete, checked worked answers.
- General MCQ contains at least **25 distinct native Quiz blocks**, with stable unique IDs, keyed answers and explanations.
- Every applicable JEE Main page and JEE Advanced page contains at least **20 distinct questions**; every applicable NEET page also contains at least **20**.
- Each question bank covers the full applicable syllabus, with varied question types and a progressive spread of difficulty.
- CHSE PYQs are not confused with probable/sample questions; PYQ year/paper/shift and official answer record are verified.
- Entrance PYQs carry the correct year/paper/session and worked explanations.
- General MCQ and entrance pages use native Quiz components without parallel quiz UI.
- No duplicate variants, fabricated provenance, unsupported filler, empty sections or placeholder files were added.
- Every internal link, sidebar entry, image reference and video embed resolves.
- Subject/chapter indexes, overview/notes pages and formula/rule sheets each have a focused, unique `tags` array of no more than 20 entries.
- Search tags identify individual heading concepts, named laws, formulas, reactions, definitions and methods; separate items are not combined into broad multi-topic tags.
- `integrations.tags.show` is false so internal search tags are not displayed as page chips.
- Question banks, derivations, diagrams/processes and resources do not receive these internal concept tags.

A page below its minimum is incomplete. Do not report it as finished or merge it as a completed question bank.

## Legacy-bank migration

The minimums apply to every newly authored or refactored question bank. Existing chapters are migrated one chapter at a time, consistent with the one-chapter workflow. Until an existing chapter has been rebuilt to all applicable minimums, it must remain explicitly listed in the legacy-bank exemption set in `scripts/check-content.mjs`. Remove that chapter from the set in the same PR that brings every applicable question page up to the new minimum. Never add a newly created chapter to the exemption set.

The validator enforces the minimums for every chapter outside that explicit legacy set. It also continues to validate IDs, keyed answers, QuizResults, Boards navigation and worked-answer presence on legacy pages.

## Publication and notification channels

Keep the two public notification channels separate:

- **Chapter announcements:** Every newly published chapter and every substantial chapter update/refactor must add a corresponding entry to `integrations.announcement.announcements` in `n0ct.config.mjs` as part of the same publication change. Use a stable, unique ID, a concise subject-and-update message, and a link to the chapter. Remove or expire entries when they are no longer timely.
- Keep the Starlight Announcement integration enabled with `displayMode: 'rotate'`. When multiple chapter announcements are active, the banner cycles through them; retain the rotate indicator so readers can navigate the active updates.
- **PWA Chapter Updates:** Keep `pwa.notifications.announcements` enabled and give the channel a clear sender label. The build-generated `n0ct-notifications.json` must contain the active chapter announcements and their chapter links. The Cloudflare Worker sends newly added entries to devices that have subscribed and enabled the Chapter Updates channel.
- **Blog:** Keep `pwa.notifications.blog` connected to the Blog RSS feed. Blog posts and other non-chapter news belong in the Blog channel; do not add blog posts, release notes or general project news to the chapter-announcement list.
- A visible announcement banner is public site content. A push notification is opt-in: the reader must have granted browser notification permission, subscribed to Web Push and enabled the relevant channel in PWA notification preferences. Never claim that every site visitor will receive a push.
- Before publication, verify the announcement ID is new, its URL resolves under the configured site base path, its visibility dates are intentional, and both notification channels are represented correctly in the generated manifest. Confirm that the successful deployment workflow triggers the Worker.

## Automated checks

Run:

~~~sh
npm run check
npm run build
~~~

The content and KaTeX checks are included in npm run check. Do not claim checks passed unless their exit status confirms success. Fix failures caused by the change. If unrelated pre-existing issues block validation, report the exact failure and do not claim a clean build.

## Pull-request scope

- Use a focused branch and clear PR title/summary.
- Keep guideline/structure changes separate from chapter refactors.
- Do not mix unrelated chapters or opportunistic formatting changes into a chapter PR.
- Include scope, total question counts per page, PYQ/probable/practice split, source types, assets, validation performed and outstanding gaps in the PR body.
- Never merge unless the maintainer explicitly requests it.
