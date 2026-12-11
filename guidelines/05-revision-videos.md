# 5. Revision videos

## Strict source and teacher whitelist

Revision videos may come **only** from these sources:

1. **Official Physics Wallah (PW) YouTube channels**, including official chapter-relevant PW channels such as Physics Wallah, JEE Wallah, PW JEE English, PW Hindi Medium, NCERT Wallah and other channels that can be verified as part of PW's official channel network.
2. **The verified personal YouTube channels of established PW teachers**. The channel must genuinely belong to the teacher, and the teacher's PW affiliation must be independently verifiable. A channel that merely uses a PW teacher's name, uploads their clips, or claims an association is not sufficient.
3. **The official Next Toppers Class 12 / 12th Science channel**.
4. **The official Science and Fun Education channel**.

No other coaching provider, educator or aggregator is allowed. Do not use All About Mathematics, VidyaWise / CBSEClass Videos, JEE Nexus / Unacademy, Vora Classes, Dear Sir, random individual tutors, re-upload channels or recommendation-site channels—even when their video has the ideal duration or high views.

### Teacher selection

Prefer the established teachers already associated with the approved sources. For Mathematics, use the known roster: **Tarun Khandelwal Sir, Sachin Jakhar Sir, Deependra Sir, Kuldeep Sir and Ushank Sir**. For other subjects, preserve known subject-teacher preferences already recorded in the project, such as **Rajwant Sir for Physics** and **Tapur Ma'am for Chemistry**.

Do not select an unfamiliar teacher just to fill a tab. Adding a new teacher or expanding the approved source list requires explicit maintainer approval. A teacher's personal channel is allowed only when the channel's ownership and that teacher's PW affiliation are verified.

## Required selection and duration targets

Aim for **three useful chapter-specific videos**, with a fourth only when it adds a genuinely different language, exam focus or teaching style. Use a different approved YouTube channel for each selected video.

| Slot | Target runtime | Purpose |
|---|---:|---|
| Quick recap | About 10 minutes (roughly 8–18 min) | Fast last-minute recall |
| Mid-length revision | About 30 minutes (roughly 20–40 min) | Concepts plus selected examples/questions |
| Full one-shot | More than 1 hour | Detailed chapter teaching/revision with worked questions |

- These are targets, not a quota. If no suitable video exists in a duration band from the approved source-and-teacher list, leave that band unfilled and state the limitation briefly. **Never widen the whitelist to force three filled slots.**
- Show the verified actual runtime, rounded to the nearest minute. Do not estimate a duration from the title, chapter timestamps or third-party recommendation snippets unless the timestamps are complete and reliable; mark timestamp-derived durations as approximate when appropriate.
- A subtopic-only video must be labelled as a **focused recap** and must state exactly which part it covers. Do not describe it as a complete chapter revision.
- A JEE session on indefinite integration does not cover the complete Class XII Integrals chapter if definite-integral properties are absent. Label the scope accurately.
- The long video must be a genuine chapter one-shot, not a whole-subject marathon, unrelated neighbouring chapter or single-topic class.
- Verify the video's title, approved channel identity, teacher, runtime, language and chapter coverage. Popularity alone is not enough.
- Match the current Class XII chapter. A CBSE/NCERT/JEE resource may support overlapping concepts but does not prove CHSE-specific coverage. State curriculum and scope differences plainly.
- Check that the video is accessible and not private, deleted, blocked or unrelated.

## Tabs and runtime labels

- Place the selector at the very top of each chapter's `index.mdx`, before notes.
- Use Starlight `Tabs` and `TabItem` imported from `@astrojs/starlight/components`.
- Use one tab per selected approved YouTube channel. The tab label is the channel name; show the video's verified actual runtime as a separate, right-aligned suffix on that same tab row, in **minutes** (for example, `15 min`, `29 min`, `338 min`). Do not bury the duration only in the description below the player.
- Keep a chapter-specific `syncKey` when channel names differ between chapters. Within a chapter, Starlight tabs must remember the selected tab.
- Embed each selected video with a descriptive title and accessible direct-watch fallback link. Use the privacy-enhanced `youtube-nocookie.com` embed host.
- Keep the layout responsive and ensure only the selected tab's player is loaded/shown.
- Add a short note under each video identifying the teacher, language, chapter scope and any limitation.
- Do not add an unapproved provider/teacher to fill a missing duration tier. Two compliant videos are better than three videos that violate this whitelist.
- Chapter overview files must be migrated from `index.md` to `index.mdx` when refactored. Subject-level indexes may remain `.md`.
