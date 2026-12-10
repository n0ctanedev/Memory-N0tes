import { readdir, readFile, access } from 'node:fs/promises';

const docsRoot = new URL('../src/content/docs/topics/', import.meta.url);
const subjects = ['maths', 'phys', 'chem', 'biology'];
const errors = [];
let chapterCount = 0;
let pageCount = 0;

async function validatePage(path, label) {
  let content;
  try {
    content = await readFile(path, 'utf8');
  } catch {
    errors.push(label + ': missing page');
    return;
  }

  pageCount++;
  if (!content.startsWith('---\n')) errors.push(label + ': missing frontmatter');
  if (!/^title:\s*.+$/m.test(content)) errors.push(label + ': missing title');
  if (!/^description:\s*.+$/m.test(content)) errors.push(label + ': missing description');
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

for (const subject of subjects) {
  const subjectDir = new URL(subject + '/', docsRoot);
  await validatePage(new URL('index.md', subjectDir), subject + '/index.md');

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
    const required = subject === 'biology'
      ? ['index.md', 'mcqs.mdx', 'diagrams-and-processes.md', 'important-questions.md']
      : ['index.md', 'mcqs.mdx', 'derivations.md', 'important-questions.md'];

    for (const filename of required) {
      await validatePage(new URL(filename, chapterDir), subject + '/' + chapter.name + '/' + filename);
    }

    if (await exists(new URL('questions.md', chapterDir))) {
      errors.push(subject + '/' + chapter.name + ': legacy questions.md remains; use mcqs.mdx and important-questions.md');
    }
  }
}

if (errors.length) {
  console.error('Content structure check failed:');
  for (const error of errors) console.error('- ' + error);
  process.exitCode = 1;
} else {
  console.log('Content structure OK: ' + subjects.length + ' subjects, ' + chapterCount + ' chapter folders, ' + pageCount + ' required pages.');
}
