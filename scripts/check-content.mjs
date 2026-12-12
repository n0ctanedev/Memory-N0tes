import { readdir, readFile, access } from "node:fs/promises";

const root = new URL("../src/content/docs/topics/", import.meta.url);
const errors = [];
let pageCount = 0;
let chapterCount = 0;

// Existing content is migrated one chapter at a time. Remove a chapter from this
// set only in the PR that brings every applicable bank in that chapter up to the
// strict minimums. Never add newly authored chapters here.
const LEGACY_QUESTION_BANK_CHAPTERS = new Set([
  "chem/solutions",
  "maths/probability",
  "maths/vector-algebra",
  "phys/electric-charges-and-fields",
  "phys/electrostatic-potential-and-capacitance",
]);

async function exists(file) {
  try { await access(file); return true; } catch { return false; }
}

async function readDir(directory) {
  try { return await readdir(directory, { withFileTypes: true }); }
  catch { return []; }
}

function checkFrontmatter(data, label) {
  if (!data.startsWith("---\n")) errors.push(label + ": missing frontmatter");
  if (!/^title:\s*.+$/m.test(data)) errors.push(label + ": missing title");
  if (!/^description:\s*.+$/m.test(data)) errors.push(label + ": missing description");
  if (/Content pending|Question bank pending|Extraction pending|Add only important/i.test(data)) {
    errors.push(label + ": unfinished placeholder content remains");
  }
}

function checkInternalSearchTags(data, label) {
  const frontmatter = data.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const tagBlock = frontmatter?.[1]?.match(/^tags:\s*\r?\n((?:[ \t]+-[^\r\n]*(?:\r?\n|$))+)/m);
  if (!tagBlock) {
    errors.push(label + ": missing internal search tags");
    return;
  }

  const tags = tagBlock[1].split(/\r?\n/)
    .map(line => line.replace(/^[ \t]*-[ \t]*/, '').trim())
    .filter(Boolean)
    .map(tag => tag.replace(/^(?:'([^']*)'|"([^"]*)")$/, (_match, single, double) => single ?? double));

  if (tags.length === 0) errors.push(label + ": internal search tags must not be empty");
  if (tags.length > 20) errors.push(label + ": has " + tags.length + " internal search tags; maximum is 20");
  const normalized = tags.map(tag => tag.toLocaleLowerCase());
  if (new Set(normalized).size !== normalized.length) {
    errors.push(label + ": internal search tags contain duplicate entries");
  }
}
function checkQuizPage(data, label, examPage = false, minimum = 0) {
  const matches = [...data.matchAll(/<Quiz\b([^>]*)>([\s\S]*?)<\/Quiz>/g)];
  const ids = new Set();

  for (const [index, match] of matches.entries()) {
    const props = match[1] ?? "";
    const body = match[2] ?? "";
    const id = props.match(/\bid\s*=\s*"([^"]+)"/)?.[1];

    if (!id) errors.push(label + ": Quiz " + (index + 1) + " has no stable ID");
    else if (ids.has(id)) errors.push(label + ": duplicate Quiz ID " + id);
    else ids.add(id);

    if (!/\[x\]|\[X\]|\[\[.+?\]\]/.test(body)) {
      errors.push(label + ": Quiz " + (index + 1) + " has no keyed answer");
    }
    if (examPage && !/\n---\s*\n/.test(body)) {
      errors.push(label + ": exam Quiz " + (index + 1) + " is missing its post-answer explanation separator");
    }
  }

  if (matches.length) {
    const results = [...data.matchAll(/<QuizResults\b/g)];
    if (results.length !== 1) {
      errors.push(label + ": expected exactly one QuizResults after the question bank");
    } else if (data.indexOf("<QuizResults") < data.lastIndexOf("</Quiz>")) {
      errors.push(label + ": QuizResults must appear after the final Quiz");
    }
  }

  if (/<ExamBank\b|ExamBank\.astro/.test(data)) {
    errors.push(label + ": legacy custom ExamBank must be replaced with native Quiz blocks");
  }
  if (minimum > 0 && matches.length < minimum) {
    errors.push(label + ": has " + matches.length + " questions; minimum is " + minimum);
  }

  return matches.length;
}

function checkBoardsPage(data, label, minimum = 0) {
  const hasIndex =
    /^##\s+(?:Sections|Quick navigation|Quick index|Contents)\b/im.test(data) ||
    /^\*\*Sections\*\*/im.test(data);
  if (!hasIndex) errors.push(label + ": Boards Questions must begin with a section index/quick navigation");
  if (/^##\s+Source rule\b/im.test(data)) {
    errors.push(label + ": remove the verbose source-rule section from the student-facing Boards Questions page");
  }
  if (!/\b(?:Answer|Solution|Explanation)\b/i.test(data)) {
    errors.push(label + ": page has no visible worked answers");
  }
  const questions = [...data.matchAll(/^###\s+Q\d{2}\b/gm)];
  if (minimum > 0 && questions.length < minimum) {
    errors.push(label + ": has " + questions.length + " numbered questions; minimum is " + minimum);
  }
  if (minimum > 0) {
    const numbers = questions.map(match => Number(match[0].match(/Q(\d{2})/)[1]));
    const expected = Array.from({ length: numbers.length }, (_, index) => index + 1);
    if (numbers.some((number, index) => number !== expected[index])) {
      errors.push(label + ": numbered questions must run sequentially from Q01 without gaps or duplicates");
    }
  }
}

async function checkFormulaSheet(file, label) {
  const data = await readFile(file, "utf8");
  const codeFree = data
    .replace(/\x60{3}[\s\S]*?\x60{3}/g, "")
    .replace(/\x60[^\x60]*\x60/g, "");
  const spans = [];
  codeFree.replace(/(?<!\$)\$[ \t]*\r?\n([\s\S]*?)\r?\n[ \t]*\$(?!\$)/g, (_m, tex) => {
    spans.push(tex);
    return "";
  });
  codeFree.replace(/(?<!\$)\$(?!\$)([^\n$]+?)\$(?!\$)/g, (_m, tex) => {
    spans.push(tex);
    return "";
  });
  if (!spans.length) errors.push(label + ": formula sheet contains no KaTeX formulae");

  // Newly migrated sheets mark their final display-result blocks. Legacy sheets
  // retain the previous all-boxed convention until refactored individually.
  const markers = [...codeFree.matchAll(/<!--\s*formula-result\s*-->/g)];
  if (markers.length) {
    const markedResults = [...codeFree.matchAll(/<!--\s*formula-result\s*-->\s*\r?\n\s*\$[ \t]*\r?\n([\s\S]*?)\r?\n\s*\$(?!\$)/g)];
    if (markers.length !== markedResults.length) {
      errors.push(label + ": every formula-result marker must immediately precede one display-math block");
    }
    for (const [index, match] of markedResults.entries()) {
      if (!/\\boxed\s*\{/.test(match[1])) {
        errors.push(label + ": final formula-result " + (index + 1) + " is not boxed");
      }
    }
  } else {
    for (const [index, tex] of spans.entries()) {
      if (!/\\boxed\s*\{/.test(tex)) {
        errors.push(label + ": legacy formula " + (index + 1) + " is not individually boxed");
      }
    }
  }

  if (/\\\(|\\\[|\$\$/.test(codeFree)) {
    errors.push(label + ": legacy or doubled KaTeX delimiters are not allowed");
  }
}

function checkReferenceFormulaNotes(data, label) {
  const markers = [...data.matchAll(/\{\s*\/\*\s*reference-formula\s*\*\/\s*\}/g)];
  const markedBlocks = [...data.matchAll(/\{\s*\/\*\s*reference-formula\s*\*\/\s*\}\s*\r?\n\s*\$[ \t]*\r?\n([\s\S]*?)\r?\n\s*\$(?!\$)/g)];

  if (markers.length !== markedBlocks.length) {
    errors.push(label + ": every reference-formula marker must immediately precede one display-math block");
  }
  for (const [index, match] of markedBlocks.entries()) {
    if (!/\\boxed\s*\{/.test(match[1])) {
      errors.push(label + ": reference formula " + (index + 1) + " is not boxed");
    }
  }

  const boxed = [...data.matchAll(/\\boxed\s*\{/g)];
  if (boxed.length !== markedBlocks.length) {
    errors.push(label + ": every boxed overview formula must have a reference-formula marker");
  }

  const workedExamples = [...data.matchAll(/^\*\*Worked (?:type|example)\b[^\n]*$/gm)];
  for (const example of workedExamples) {
    const rest = data.slice(example.index);
    const nextHeading = rest.slice(1).search(/^##\s+/m);
    const section = nextHeading < 0 ? rest : rest.slice(0, nextHeading + 1);
    if (/\\boxed\s*\{/.test(section)) {
      errors.push(label + ": worked-example results must remain unboxed (" + example[0] + ")");
    }
  }
}

async function checkPage(file, subject, chapter, name) {
  const label = subject + (chapter ? "/" + chapter : "") + "/" + name;
  const data = await readFile(file, "utf8");
  pageCount++;
  checkFrontmatter(data, label);
  if (["index.md", "index.mdx", "formula-sheet.md", "rule-sheet.md"].includes(name)) {
    checkInternalSearchTags(data, label);
  }
  if (subject === "maths" && ["integrals", "applications-of-derivatives"].includes(chapter) && name === "index.mdx") {
    checkReferenceFormulaNotes(data, label);
  }

  const legacyBank = chapter && LEGACY_QUESTION_BANK_CHAPTERS.has(subject + "/" + chapter);
  if (name === "general-mcq.mdx") checkQuizPage(data, label, false, legacyBank ? 0 : 25);
  if (["jee-mains.mdx", "jee-advanced.mdx", "neet.mdx"].includes(name)) {
    checkQuizPage(data, label, true, legacyBank ? 0 : 20);
  }
  if (name === "boards-questions.md") checkBoardsPage(data, label, legacyBank ? 0 : 30);
  if (name === "formula-sheet.md") await checkFormulaSheet(file, label);
}

for (const subjectEntry of await readDir(root)) {
  if (!subjectEntry.isDirectory()) continue;
  const subject = subjectEntry.name;
  const subjectDir = new URL(subject + "/", root);
  const subjectFiles = await readDir(subjectDir);

  const hasChapters = subjectFiles.some(entry => entry.isDirectory());
  if (hasChapters) {
    const subjectIndex = ["index.md", "index.mdx"].find(name =>
      subjectFiles.some(entry => entry.isFile() && entry.name === name)
    );
    if (!subjectIndex) errors.push(subject + ": missing subject index");
    else await checkPage(new URL(subjectIndex, subjectDir), subject, "", subjectIndex);
  }

  for (const entry of subjectFiles.filter(item => item.isFile() && item.name === "formula-sheet.md")) {
    await checkPage(new URL(entry.name, subjectDir), subject, "", entry.name);
  }

  for (const entry of subjectFiles.filter(item => item.isDirectory())) {
    const chapter = entry.name;
    const chapterDir = new URL(chapter + "/", subjectDir);
    const chapterFiles = await readDir(chapterDir);
    const names = chapterFiles.filter(item => item.isFile()).map(item => item.name);

    const overview = names.includes("index.mdx") ? "index.mdx" : names.includes("index.md") ? "index.md" : null;
    if (!overview) {
      errors.push(subject + "/" + chapter + ": missing chapter overview (index.mdx)");
      continue;
    }
    if (names.includes("index.mdx") && names.includes("index.md")) {
      errors.push(subject + "/" + chapter + ": duplicate index.md and index.mdx; keep only index.mdx");
    }
    if (!names.includes("general-mcq.mdx")) {
      errors.push(subject + "/" + chapter + ": missing general-mcq.mdx");
    }

    chapterCount++;
    for (const name of names.filter(name => /\.(md|mdx)$/i.test(name))) {
      if (name === "index.md" || name === "index.mdx" ||
          name === "general-mcq.mdx" || name === "boards-questions.md" ||
          name === "derivations.md" || name === "diagrams-and-processes.md" ||
          name === "jee-mains.mdx" || name === "jee-advanced.mdx" ||
          name === "neet.mdx" || name === "formula-sheet.md" ||
          name === "rule-sheet.md" || name === "resources.md") {
        await checkPage(new URL(name, chapterDir), subject, chapter, name);
      }
    }

    for (const legacy of ["mcqs.mdx", "important-questions.md", "questions.md"]) {
      if (names.includes(legacy)) errors.push(subject + "/" + chapter + ": legacy file " + legacy + " remains");
    }
  }
}

try {
  const config = await readFile(new URL("../n0ct.config.mjs", import.meta.url), "utf8");
  if (!/quizDefaults\s*:\s*\{[^}]*autoNumber\s*:\s*true/.test(config)) {
    errors.push("Quiz config: site-wide autoNumber must be enabled");
  }
  if (!/quizDefaults\s*:\s*\{[^}]*shuffle\s*:\s*true/.test(config)) {
    errors.push("Quiz config: site-wide answer shuffle must be enabled");
  }
  if (!/tags:\s*\{\s*show:\s*false\s*\}/.test(config)) {
    errors.push("Search tags: integrations.tags.show must be false so internal tags are hidden");
  }
  const searchWeights = config.match(/metaWeights:\s*\{\s*tags:\s*(\d+),\s*title:\s*(\d+),\s*description:\s*(\d+)/);
  if (!searchWeights || !(Number(searchWeights[1]) > Number(searchWeights[2]) &&
      Number(searchWeights[2]) > Number(searchWeights[3]) && Number(searchWeights[3]) > 1)) {
    errors.push("Search weights: require tags > title > description > default content weight (1)");
  }
} catch {
  errors.push("Quiz config: unable to read n0ct.config.mjs");
}

if (errors.length) {
  console.error("Content structure check failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Content structure OK: " + chapterCount + " registered chapter folders and " + pageCount + " content/reference pages checked.");
  console.log("Strict question-bank minimums enforced for all non-legacy chapters; " + LEGACY_QUESTION_BANK_CHAPTERS.size + " existing chapters remain on the one-at-a-time migration allowlist.");
}
