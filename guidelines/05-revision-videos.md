# 5. Revision videos

## Required selection: three distinct channels

Each chapter overview should provide **three useful chapter-specific videos** when suitable public videos are available:

| Slot | Target runtime | Purpose |
|---|---:|---|
| Quick recap | About 10 minutes (roughly 8–18 min) | Fast last-minute recall |
| Mid-length revision | About 30 minutes (roughly 20–40 min) | Concepts plus selected examples/questions |
| Full one-shot | More than 1 hour | Detailed chapter teaching/revision with worked questions |

- Use a **different YouTube channel for each slot within the same chapter**. Do not fill all slots from PW, Next Toppers or any single provider.
- A fourth video is optional only when it adds a genuinely different teaching style, language or useful scope; it must also be from a different channel.
- The duration bands are targets, not permission to mislabel. Show the actual runtime in minutes. If no genuinely suitable video exists in a band, use the closest verified chapter-specific option and state the mismatch plainly; do not pretend a 17-minute video is 10 minutes or a topic-only clip is a complete chapter revision.
- Prefer Hindi or Hinglish revision from trusted educators and established channels (for example PW/JEE Wallah, Next Toppers, All About Mathematics, VidyaWise, JEE Nexus/Unacademy, Science and Fun). These are examples, not a closed list. Choose the best fit for the actual chapter.
- Verify the actual video's title, channel, teacher, runtime, language and chapter coverage. Popularity alone is not enough.
- The long video should be a genuine chapter one-shot, not a whole-subject marathon or an unrelated neighbouring chapter. Check whether it covers all relevant parts (for Integrals, distinguish indefinite from definite integration; for AOD, distinguish the CHSE core from broader JEE extensions).
- Match the current Class XII chapter. An NCERT/CBSE/JEE resource may support overlapping concepts but does not prove CHSE-specific coverage. State any curriculum or scope mismatch.
- Check that the YouTube video is accessible and not private, deleted, blocked or unrelated.

## Tabs and runtime labels

- Place the selector at the very top of each chapter's `index.mdx`, before notes.
- Use Starlight `Tabs` and `TabItem` imported from `@astrojs/starlight/components`.
- Use one tab per selected channel. The tab label is the channel name; display the video's actual runtime as a separate, right-aligned suffix on that same tab row, in **minutes** (for example, `12 min`, `26 min`, `338 min`). Do not bury the duration only in the description below the player.
- Keep a chapter-specific `syncKey` when channel names differ between chapters. Do not force identical provider labels merely to sync unrelated channel choices. Within a chapter, Starlight tabs must remember the selected tab.
- Embed each selected video with a descriptive title and accessible direct-watch fallback link. Use the privacy-enhanced `youtube-nocookie.com` embed host.
- Keep the layout responsive and ensure only the selected tab's player is loaded/shown.
- Add a short note under the tabs identifying language, teacher, what is covered, and what it does not cover. Be honest about board/JEE syllabus differences.
- Chapter overview files must be migrated from `index.md` to `index.mdx` when refactored. Subject-level indexes may remain `.md`.