import { readdir, readFile, access } from "node:fs/promises";

const root = new URL("../src/content/docs/topics/", import.meta.url);
const required = {
  maths: ["index.md", "general-mcq.mdx", "derivations.md", "boards-questions.md", "jee-mains.mdx", "jee-advanced.mdx"],
  phys: ["index.md", "general-mcq.mdx", "derivations.md", "boards-questions.md", "jee-mains.mdx", "jee-advanced.mdx", "neet.mdx"],
  chem: ["index.md", "general-mcq.mdx", "derivations.md", "boards-questions.md", "jee-mains.mdx", "jee-advanced.mdx", "neet.mdx"],
  biology: ["index.md", "general-mcq.mdx", "diagrams-and-processes.md", "boards-questions.md", "neet.mdx"]
};

const errors = [];
let count = 0;
async function exists(file) { try { await access(file); return true; } catch { return false; } }

function checkQuiz(data, label) {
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

  }
  return matches;
}

function checkExamPage(data, label, subject, chapter, filename) {
  if (subject !== "chem" && subject !== "maths") return;

  if (subject === "maths" && chapter === "linear-programming") {
    const marker = filename === "jee-mains.mdx"
      ? "Not in the published JEE Main 2027 Mathematics syllabus."
      : "Awaiting the JEE Advanced 2027 syllabus.";
    if (!data.includes(marker)) errors.push(label + ": missing explicit exam-scope status");
    if (/<Quiz\b|<QuizResults\b|<ExamScoreSummary\b|<ExamBank\b/.test(data)) {
      errors.push(label + ": out-of-scope Linear Programming page must not contain a scored bank");
    }
    return;
  }

  const quizzes = [...data.matchAll(/<Quiz\b([^>]*)>([\s\S]*?)<\/Quiz>/g)];
  for (const [index, quiz] of quizzes.entries()) {
    if (!/\n---\s*\n/.test(quiz[2] ?? "")) {
      errors.push(label + ": exam Quiz " + (index + 1) + " is missing its hidden post-answer explanation separator");
    }
  }
  const minimum = 6;
  if (quizzes.length < minimum) {
    errors.push(label + ": expected at least " + minimum + " native Quiz blocks (3 verified PYQs and 3 original probable questions)");
  }

  const pyqCount = quizzes.filter(([, , body]) => /Verified PYQ/.test(body ?? "")).length;
  const probableCount = quizzes.filter(([, , body]) => /Original probable practice — not a PYQ/.test(body ?? "")).length;
  if (pyqCount < 3) errors.push(label + ": expected at least 3 individually labelled verified PYQs");
  if (probableCount < 3) errors.push(label + ": expected at least 3 separately labelled original probable questions");

  if (data.includes("<ExamBank") || data.includes("ExamBank.astro")) {
    errors.push(label + ": legacy custom ExamBank UI must be removed in favour of native Quiz blocks");
  }

  const results = [...data.matchAll(/<QuizResults\b/g)];
  if (results.length !== 1) {
    errors.push(label + ": expected exactly one native QuizResults component");
  } else {
    const lastQuizEnd = data.lastIndexOf("</Quiz>");
    if (data.indexOf("<QuizResults") < lastQuizEnd) {
      errors.push(label + ": QuizResults must appear after the final Quiz block");
    }
  }

  const usesRawMarks = filename === "jee-mains.mdx" || filename === "neet.mdx";
  const scoreMatches = [...data.matchAll(/<ExamScoreSummary\b/g)];
  if (usesRawMarks) {
    if (scoreMatches.length !== 1) errors.push(label + ": expected one native-quiz-derived JEE Main / NEET raw-score summary");
    else if (data.indexOf("<ExamScoreSummary") < data.lastIndexOf("<QuizResults")) {
      errors.push(label + ": raw-score summary must appear below native QuizResults");
    }
  } else if (scoreMatches.length) {
    errors.push(label + ": JEE Advanced must not claim a generic raw score; marking is question/section-specific");
  }
}


function checkBoardsPage(data, label, subject) {
  if (!data.includes("## Source rule")) {
    errors.push(label + ": missing Boards Questions source rule");
    return;
  }

  if (subject === "maths") {
    if (!data.includes("## Elements textbook questions")) {
      errors.push(label + ": Mathematics Boards Questions must use the Elements textbook-question structure");
    }
    if (!/direct questions printed in Elements/i.test(data)) {
      errors.push(label + ": Mathematics Boards Questions must state the direct-Elements-only rule");
    }
    if (!/Elements chapter number and title, exercise\/section and printed question number/i.test(data)) {
      errors.push(label + ": missing exact Elements source-locator requirement");
    }
    if (/^#{2,3}\\s*(?:Verified CHSE PYQs|Original CHSE-pattern practice)/im.test(data)) {
      errors.push(label + ": Mathematics Boards Questions must not include PYQs or original board-style practice");
    }
    return;
  }

  if (!data.includes("## Verified CHSE PYQs")) {
    errors.push(label + ": missing a separate Verified CHSE PYQs section");
  }
  if (!data.includes("## Original CHSE-pattern practice — not a PYQ")) {
    errors.push(label + ": missing a separate Original CHSE-pattern practice section");
  }
  if (!/CHSE syllabus/i.test(data) || !/question pattern/i.test(data)) {
    errors.push(label + ": must reference the applicable CHSE syllabus and official question pattern");
  }
  if (!/NCERT.{0,120}(not|no).{0,80}(filter|eligibility)/is.test(data)) {
    errors.push(label + ": must state that NCERT is not an eligibility filter for CHSE board questions");
  }
  if (/only direct questions printed in the primary textbook|textbook-only structure/i.test(data)) {
    errors.push(label + ": Physics/Chemistry/Biology Boards Questions must not be restricted to textbook-only questions");
  }
  if (/CHSE Odisha:\s*2-mark definitions/i.test(data)) {
    errors.push(label + ": do not hard-code generic mark categories; follow the current CHSE pattern");
  }
}

async function checkFormulaSheets() {
  const paths = [
    "chem/formula-sheet.md",
    "phys/formula-sheet.md",
    "maths/formula-sheet.md",
    "maths/applications-of-derivatives/formula-sheet.md",
    "maths/integrals/formula-sheet.md"
  ];
  for (const relative of paths) {
    let data;
    try { data = await readFile(new URL(relative, root), "utf8"); }
    catch { errors.push(relative + ": missing formula sheet"); continue; }

    const codeFree = data.replace(/\x60{3}[\s\S]*?\x60{3}/g, "").replace(/\x60[^\x60]*\x60/g, "");
    const spans = [];
    let remaining = codeFree.replace(/(?<!\$)\$[ \t]*\r?\n([\s\S]*?)\r?\n[ \t]*\$(?!\$)/g, (_match, tex) => {
      spans.push(tex);
      return "";
    });
    remaining.replace(/(?<!\$)\$(?!\$)([^\n$]+?)\$(?!\$)/g, (_match, tex) => {
      spans.push(tex);
      return "";
    });
    if (!spans.length) errors.push(relative + ": formula sheet contains no KaTeX formulae");
    for (const [index, tex] of spans.entries()) {
      if (!/\\boxed\s*\{/.test(tex)) errors.push(relative + ": formula " + (index + 1) + " is not boxed");
    }
    if (/\\\(|\\\[|\$\$/.test(codeFree)) errors.push(relative + ": legacy or doubled KaTeX delimiters are not allowed");
  }
}

async function check(file, label, subject, chapter, name) {
  let data;
  try { data = await readFile(file, "utf8"); }
  catch { errors.push(label + ": missing"); return; }

  count++;
  if (!data.startsWith("---\n")) errors.push(label + ": missing frontmatter");
  if (!/^title:\s*.+$/m.test(data)) errors.push(label + ": missing title");
  if (!/^description:\s*.+$/m.test(data)) errors.push(label + ": missing description");
  if (name === "boards-questions.md") checkBoardsPage(data, label, subject);
  if (data.includes("ExamBank.astro") || /<ExamBank\b/.test(data)) {
    errors.push(label + ": legacy ExamBank component must be replaced with native Quiz blocks");
  }

  if (file.pathname.endsWith(".mdx")) {
    checkQuiz(data, label);
    if ((subject === "chem" && ["jee-mains.mdx", "jee-advanced.mdx", "neet.mdx"].includes(name)) ||
        (subject === "maths" && ["jee-mains.mdx", "jee-advanced.mdx"].includes(name))) {
      checkExamPage(data, label, subject, chapter, name);
    }
  }
}

for (const subject of Object.keys(required)) {
  const dir = new URL(subject + "/", root);
  if (!await exists(new URL("index.md", dir))) {
    errors.push(subject + ": missing subject index");
    continue;
  }
  if (subject !== "biology" && !await exists(new URL("formula-sheet.md", dir))) {
    errors.push(subject + ": missing formula sheet");
  }

  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); }
  catch { continue; }

  for (const entry of entries.filter(item => item.isDirectory())) {
    const chapter = new URL(entry.name + "/", dir);
    for (const name of required[subject]) {
      await check(
        new URL(name, chapter),
        subject + "/" + entry.name + "/" + name,
        subject,
        entry.name,
        name
      );
    }
    for (const legacy of ["mcqs.mdx", "important-questions.md", "questions.md"]) {
      if (await exists(new URL(legacy, chapter))) {
        errors.push(subject + "/" + entry.name + ": legacy file " + legacy + " remains");
      }
    }
  }
}

const calculusCoverage = [
  { chapter: "applications-of-derivatives", quizzes: 20, questions: 16 },
  { chapter: "integrals", quizzes: 24, questions: 28 }
];

for (const item of calculusCoverage) {
  const dir = new URL("maths/" + item.chapter + "/", root);
  const label = "maths/" + item.chapter;
  const pages = ["index.md", "formula-sheet.md", "general-mcq.mdx", "boards-questions.md", "derivations.md"];
  const contents = {};

  for (const page of pages) {
    const file = new URL(page, dir);
    if (!await exists(file)) {
      errors.push(label + ": missing calculus page " + page);
      continue;
    }
    contents[page] = await readFile(file, "utf8");
    if (/Content pending|Add only important/i.test(contents[page])) {
      errors.push(label + "/" + page + ": unfinished content placeholder remains");
    }
  }

  const quizPage = contents["general-mcq.mdx"] ?? "";
  const quizzes = [...quizPage.matchAll(/<Quiz\b([^>]*)>([\s\S]*?)<\/Quiz>/g)];
  if (quizzes.length !== item.quizzes) {
    errors.push(label + "/general-mcq.mdx: expected " + item.quizzes + " native Quiz blocks, found " + quizzes.length);
  }
  if ([...quizPage.matchAll(/<QuizResults\b/g)].length !== 1 ||
      quizPage.indexOf("<QuizResults") < quizPage.lastIndexOf("</Quiz>")) {
    errors.push(label + "/general-mcq.mdx: expected one QuizResults after the full question set");
  }


}

const integralOverview = await readFile(new URL("maths/integrals/index.md", root), "utf8");
for (const required of ["General rational quadratic forms", "General radical quadratic forms", "For $a<0$", "D=0"]) {
  if (!integralOverview.includes(required)) {
    errors.push("maths/integrals/index.md: missing general integral case " + required);
  }
}

await checkFormulaSheets();

try {
  const config = await readFile(new URL("../n0ct.config.mjs", import.meta.url), "utf8");
  if (!/quizDefaults\s*:\s*\{[^}]*autoNumber\s*:\s*true/.test(config)) {
    errors.push("Quiz config: site-wide autoNumber must be enabled");
  }
  if (!/quizDefaults\s*:\s*\{[^}]*shuffle\s*:\s*true/.test(config)) {
    errors.push("Quiz config: site-wide answer shuffle must be enabled");
  }
} catch {
  errors.push("Quiz config: unable to read n0ct.config.mjs");
}

if (errors.length) {
  console.error("Content structure check failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Content structure OK: " + count + " required chapter pages checked, including native JEE/NEET Quiz coverage, verified PYQs, raw-mark integration and complete CHSE calculus chapter checks.");
}
