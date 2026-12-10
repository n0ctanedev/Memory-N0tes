import { readdir, readFile } from 'node:fs/promises';

const docsRoot = new URL('../src/content/docs/', import.meta.url);
const subjects = ['physics', 'chemistry', 'mathematics'];
let total = 0;
const errors = [];

for (const subject of subjects) {
  const directory = new URL(subject + '/', docsRoot);
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch {
    errors.push('Missing subject directory: ' + subject);
    continue;
  }

  const chapterFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => entry.name);

  if (chapterFiles.length === 0) errors.push('No chapter Markdown files found for ' + subject);

  for (const file of chapterFiles) {
    const content = await readFile(new URL(subject + '/' + file, docsRoot), 'utf8');
    if (!content.startsWith('---\n')) errors.push(subject + '/' + file + ': missing frontmatter');
    if (!/^title:\s*.+$/m.test(content)) errors.push(subject + '/' + file + ': missing title');
    if (!/^description:\s*.+$/m.test(content)) errors.push(subject + '/' + file + ': missing description');
    total++;
  }
}

if (errors.length) {
  console.error('Content structure check failed:');
  for (const error of errors) console.error('- ' + error);
  process.exitCode = 1;
} else {
  console.log('Content structure OK: ' + total + ' chapter Markdown files across ' + subjects.length + ' NCERT subjects.');
}
