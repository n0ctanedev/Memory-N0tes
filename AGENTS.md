# Agent Instructions — Memory N0tes

- Astro + Starlight, N0ct theme v1.5.1. Follow GUIDELINES.md.
- Academic sources: CHSE Odisha and Bureau's Elements of Mathematics for Maths; official NCERT for Physics, Chemistry and Biology.
- Maths chapters: overview, general MCQ, derivations, board questions, JEE Main and JEE Advanced.
- Physics/Chemistry add NEET; Biology uses diagrams/processes, board questions and NEET.
- Maths, Physics and Chemistry each have a subject formula sheet.
- Verify PYQ year, shift/paper and final answer source; otherwise label Original practice.
- Keep Maths syllabus extensions separate from CHSE core.
- Multiline KaTeX uses aligned/gathered with valid alignment points outside subscripts/superscripts. Chemistry uses mhchem.
- Store diagrams in chapter assets with descriptive filenames and meaningful alt text.
- JEE Main/NEET use the cited year's raw marks; JEE Advanced is question-specific. Show raw marks, not rank.
- Use only public/favicon.svg as the PWA and notification icon; do not add generated PWA icon assets.
- Blog posts live under src/content/docs/blog/ and use the configured n0ctanedev author profile.
- PWA Web Push is event-driven through the Cloudflare Worker in cloudflare/pwa-push; never add polling.
- npm run check includes Astro, content structure and KaTeX tests. npm run build must pass before claiming build verification.
- Do not merge PRs unless explicitly requested. Never disguise pending pages or unverified PYQs as complete.
