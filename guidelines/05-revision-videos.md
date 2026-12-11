# 5. Hindi revision videos

## Language and teachers

- Revision videos must be **Hindi-language**. Do not use Odia-language revision videos.
- Prioritise trusted educators and established channels such as Physics Wallah (PW), NextToppers (NT) and Science and Fun (SNF).
- Preferred teacher examples include Rajwant Sir for Physics and Tapur Ma'am on NextToppers for Chemistry. These are examples, not a restriction; choose the best available teacher for the actual chapter.
- Verify the individual video's language, teacher and chapter coverage. Popularity alone is not enough.

## Selecting videos

- Prefer concise chapter-wise rapid revision, ideally around 10 minutes.
- A somewhat longer revision is acceptable when the chapter cannot be covered responsibly in ten minutes. Do not substitute an unrelated multi-hour lecture.
- Match the current Class XII chapter and applicable curriculum. An NCERT/CBSE revision may support concepts but does not prove CHSE-specific coverage.
- Check that the YouTube video is accessible and not private, deleted, blocked or unrelated.
- Add only genuinely useful videos; do not fill every provider tab for symmetry.

## Synced provider tabs

- Place the video selector at the very top of every chapter's index.mdx, before notes.
- Use Starlight Tabs and TabItem imported from @astrojs/starlight/components.
- Give all chapter video selectors the same syncKey and the same provider tab labels so a student's provider preference persists across chapters. Starlight synced tabs remember the active label across page navigations.
- Embed the selected YouTube video with a descriptive title and an accessible direct-watch fallback link.
- Keep the layout responsive. Do not load several video players when only one provider tab is selected.
- Chapter overview files must be migrated from index.md to index.mdx when the chapter is refactored. Subject-level indexes may remain .md.
