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

async function check(file, label, subject, chapter, name) {
  let data;
  try { data = await readFile(file, "utf8"); }
  catch { errors.push(label + ": missing"); return; }

  count++;
  if (!data.startsWith("---\n")) errors.push(label + ": missing frontmatter");
  if (!/^title:\s*.+$/m.test(data)) errors.push(label + ": missing title");
  if (!/^description:\s*.+$/m.test(data)) errors.push(label + ": missing description");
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
  console.log("Content structure OK: " + count + " required chapter pages checked, including native JEE/NEET Quiz coverage, verified PYQs, probable practice and raw-mark integration.");
}
