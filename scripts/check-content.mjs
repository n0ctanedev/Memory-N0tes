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

  if (label.endsWith('/mcqs.mdx')) validateQuizMarkup(content, label);
}

function validateQuizMarkup(content, label) {
  const quizTags = [...content.matchAll(/<Quiz\\b([^>]*)>/g)];
  if (quizTags.length === 0) return;

  const ids = new Set();
  for (const [index, match] of quizTags.entries()) {
    const props = match[1] ?? '';
    const id = props.match(/\\bid\\s*=\\s*"([^"]+)"/)?.[1];
    if (!id) {
      errors.push(label + ': Quiz ' + (index + 1) + ' is missing an explicit stable id');
      continue;
    }
    if (ids.has(id)) errors.push(label + ': duplicate Quiz id "' + id + '"');
    ids.add(id);
    if (!/\\bautoNumber\\s*=\\{true\\}/.test(props)) {
      errors.push(label + ': Quiz "' + id + '" must enable autoNumber={true}');
    }
    if (!/\\bautoSubmit\\s*=\\{true\\}/.test(props)) {
      errors.push(label + ': Quiz "' + id + '" must enable autoSubmit={true} for per-question saving');
    }
  }

  const resultPanels = [...content.matchAll(/<QuizResults\\b/g)];
  if (resultPanels.length !== 1) {
    errors.push(label + ': expected exactly one QuizResults component; found ' + resultPanels.length);
  } else if (content.indexOf('<QuizResults') < content.lastIndexOf('</Quiz>')) {
    errors.push(label + ': QuizResults must appear after the final Quiz component');
  }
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
