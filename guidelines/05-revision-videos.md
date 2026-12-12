# 5. Revision videos

## Strict source and teacher whitelist

Revision videos may come **only** from these sources:

1. **Official Physics Wallah (PW) YouTube channels**, including verified channels such as Physics Wallah, JEE Wallah, PW JEE English, PW Hindi Medium, NCERT Wallah and other channels demonstrably in PW's official channel network.
2. **Verified personal YouTube channels of established PW teachers**. Channel ownership and the teacher's PW affiliation must both be independently verified.
3. **The official Next Toppers Class 12 / 12th Science channel**.
4. **The official Science and Fun Education channel**.

Do not use other coaching providers, aggregators, unofficial re-upload channels or individual tutors—even when their videos match the desired duration. In particular, do not use All About Mathematics, VidyaWise / CBSEClass Videos, JEE Nexus / Unacademy, Vora Classes, Dear Sir or random recommendation-site channels.

### Approved Mathematics teachers

Prefer the established roster: **Tarun Khandelwal Sir, Sachin Jakhar Sir, Deependra Sir, Kuldeep Sir and Ushank Sir**. For other subjects, preserve the known subject-teacher preferences recorded by the project, such as **Rajwant Sir for Physics** and **Tapur Ma'am for Chemistry**.

Do not select an unfamiliar teacher just to fill a slot. Adding a teacher or expanding the approved source list requires explicit maintainer approval. A teacher's personal channel is allowed only when ownership and affiliation are verified.

## Required and optional video slots

Every chapter overview must aim to provide the following four distinct resources. The first two are **mandatory**; the last two are optional enrichment.

| Slot | Status | Runtime | Purpose |
|---|---|---:|---|
| Rapid chapter revision | **Required** | Under 30 minutes | A complete, compressed pass through the chapter's core ideas and essential results |
| Full chapter one-shot | **Required** | 60–90 minutes (1–1.5 hours) | A coherent chapter-level teaching/revision session with examples |
| Focused micro-revision | Optional | 15–20 minutes | A genuinely focused subtopic recap; state its exact scope |
| Extended one-shot | Optional | 2–2.5 hours | A slower, more detailed chapter session with worked questions |

- The required rapid recap and required full one-shot are separate resources. Do not count one video twice to fill two slots.
- The full one-shot must be a genuine chapter-level lesson. A single-subtopic class, a whole-subject marathon or a session covering unrelated chapters does not qualify.
- The optional micro-revision must focus on a clearly named subtopic. A complete-chapter rapid recap does not automatically count as the focused micro-revision.
- The optional extended video must be between 120 and 150 minutes. A four- or five-hour lecture is not a substitute.
- These runtime bands are strict. Do not widen a duration range or use a non-approved channel/teacher to make a slot appear complete.
- If a mandatory resource cannot be found, keep the slot explicitly marked **not yet sourced** in the overview and resources page, record the search limitation, and report the chapter as having an outstanding resource gap. Never invent a video or claim the chapter meets the requirement.
- Optional slots may remain unfilled. State briefly when no suitable approved source was found; do not add a placeholder player.
- Use different approved channels for the rapid recap and full one-shot where suitable, and avoid repeating the same video in multiple slots.

## Verification requirements

Before including a video, verify:

- Exact title and direct YouTube URL/video ID.
- The channel is one of the approved official channels, or the teacher-owned channel is independently verified.
- Teacher identity and approved-roster status.
- Hindi/Hinglish language.
- Actual runtime, using YouTube metadata or a reliable complete duration record.
- Chapter coverage against the intended slot.
- Public accessibility; it must not be deleted, private, blocked or unrelated.

Show the verified actual runtime rounded to the nearest minute. Mark a runtime approximate only when it comes from a complete timestamp record rather than the platform's own duration metadata. Never infer runtime from the title or partial chapter timestamps.

A focused subtopic video must be labelled **Focused micro-revision** and name the exact subtopic. Do not imply that a focused video covers the full chapter.

Match the current Class XII chapter and exam scope. A CBSE/NCERT/JEE resource may cover overlapping concepts but does not prove CHSE-specific coverage. State curriculum and syllabus differences plainly.

## Tabs and presentation

- Place the video selector at the very top of each chapter's `index.mdx`, before the chapter notes.
- Use Starlight `Tabs` and `TabItem` imported from `@astrojs/starlight/components`.
- Use one tab per selected approved YouTube channel. Use the channel name as the tab label and show the verified runtime as a separate, right-aligned suffix on that same tab row, in minutes (for example, `18 min`, `75 min`, `143 min`).
- Use a chapter-specific `syncKey`.
- Embed videos with a descriptive title and an accessible direct-watch link. Use `youtube-nocookie.com`.
- Keep the layout responsive and only load/show the selected tab's player.
- Add a concise description below each player: slot type, teacher, language, exact chapter coverage and any limitation.
- Show missing mandatory slots as text—not as empty tabs or fake players.
- Migrate a chapter overview from `index.md` to `index.mdx` when it is next refactored. Subject-level indexes may remain `.md`.
