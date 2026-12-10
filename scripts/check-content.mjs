import { readdir, readFile } from 'node:fs/promises';

const docsRoot = new URL('../src/content/docs/topics/', import.meta.url);
const subjects = ['maths', 'phys', 'chem', 'biology'];
const errors = [];
let chapterCount = 0;
let markdownCount = 0;

async function validateMarkdown(path, label) {
  let content;
  try {
    content = await readFile(path, 'utf8');
  } catch {
    errors.push(label + ': missing file');
    return;
  }
  markdownCount++;
  if (!content.startsWith('---\n')) errors.push(label + ': missing frontmatter');
  if (!/^title:\s*.+$/m.test(content)) errors.push(label + ': missing title');
  if (!/^description:\s*.+$/m.test(content)) errors.push(label + ': missing description');
}

for (const subject of subjects) {
  const subjectDir = new URL(subject + '/', docsRoot);
  await validateMarkdown(new URL('index.md', subjectDir), subject + '/index.md');

  let entries;
  try {
    entries = await readdir(subjectDir, { withFileTypes: true });
  } catch {
    errors.push(subject + ': missing subject directory');
    continue;
  }

  const chapters = entries.filter((entry) => entry.isDirectory());
  for (const chapter of chapters) {
    chapterCount++;
    const chapterDir = new URL(chapter.name + '/', subjectDir);
    for (const required of ['index.md', 'derivations.md', 'questions.md']) {
      await validateMarkdown(new URL(required, chapterDir), subject + '/' + chapter.name + '/' + required);
    }
  }
}

if (errors.length) {
  console.error('Content structure check failed:');
  for (const error of errors) console.error('- ' + error);
  process.exitCode = 1;
} else {
  console.log('Content structure OK: ' + subjects.length + ' subjects, ' + chapterCount + ' chapter folders, ' + markdownCount + ' Markdown files.');
}
