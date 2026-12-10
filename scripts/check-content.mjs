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
  const qs = [...data.matchAll(/<Quiz\b([^>]*)>/g)];
  if (!qs.length) return;
  const ids = new Set();
  for (const [i, q] of qs.entries()) {
    const id = (q[1] || "").match(/\bid\s*=\s*"([^"]+)"/)?.[1];
    if (!id) { errors.push(label + ": Quiz " + (i + 1) + " has no ID"); continue; }
    if (ids.has(id)) errors.push(label + ": duplicate Quiz ID " + id);
    ids.add(id);
    if (!/\bautoNumber\s*=\s*\{true\}/.test(q[1])) errors.push(label + ": " + id + " missing autoNumber");
    if (!/\bautoSubmit\s*=\s*\{true\}/.test(q[1])) errors.push(label + ": " + id + " missing autoSubmit");
  }
  const results = [...data.matchAll(/<QuizResults\b/g)];
  if (results.length !== 1) errors.push(label + ": expected exactly one QuizResults");
  else if (data.indexOf("<QuizResults") < data.lastIndexOf("</Quiz>")) errors.push(label + ": QuizResults appears before the final question");
}
function checkExamBank(data, label, subject, chapter, file) {
  if (subject !== "chem" && subject !== "maths") return;
  if (subject === "maths" && chapter === "linear-programming") {
    const marker = file === "jee-mains.mdx"
      ? "Not in the published JEE Main 2027 Mathematics syllabus."
      : "Awaiting the JEE Advanced 2027 syllabus.";
    if (!data.includes(marker)) errors.push(label + ": missing explicit exam-scope status");
    if (data.includes("<ExamBank")) errors.push(label + ": out-of-scope chapter should not contain a scored bank");
    return;
  }
  if (!data.includes("<ExamBank")) errors.push(label + ": substantive scored ExamBank is missing");
  if (data.includes("Question bank pending")) errors.push(label + ": pending placeholder remains");
  const questionCount = [...data.matchAll(/"id"\s*:\s*"/g)].length;
  const explanationCount = [...data.matchAll(/"explanation"\s*:\s*"/g)].length;
  const minimumQuestions = file === "jee-mains.mdx" ? 3 : 2;
  if (questionCount < minimumQuestions) errors.push(label + ": expected at least " + minimumQuestions + " scored questions");
  if (explanationCount < minimumQuestions) errors.push(label + ": expected a worked explanation for every question");
  if (file === "jee-mains.mdx") {
    const bankMatch = data.match(/questions=\{([\s\S]*?)\n\]\}\n\/>/);
    if (!bankMatch) errors.push(label + ": could not parse the JEE Main question array");
    else {
      try {
        const questions = JSON.parse(bankMatch[1] + "\n]");
        const numericQuestions = questions.filter(question => question.type === "numeric");
        if (!numericQuestions.length) errors.push(label + ": missing numerical-value question");
        for (const question of numericQuestions) {
          if (!Number.isInteger(question.answer)) errors.push(label + "/" + question.id + ": JEE Main numerical answer must be an integer");
          if ((question.tolerance ?? 0) !== 0) errors.push(label + "/" + question.id + ": JEE Main numerical answer must use exact integer matching");
        }
      } catch {
        errors.push(label + ": invalid JEE Main question JSON");
      }
    }
  }
}
async function check(file, label, subject, chapter, name) {
  let data;
  try { data = await readFile(file, "utf8"); } catch { errors.push(label + ": missing"); return; }
  count++;
  if (!data.startsWith("---\n")) errors.push(label + ": missing frontmatter");
  if (!/^title:\s*.+$/m.test(data)) errors.push(label + ": missing title");
  if (!/^description:\s*.+$/m.test(data)) errors.push(label + ": missing description");
  if (file.pathname.endsWith(".mdx")) checkQuiz(data, label);
  if ((subject === "chem" && ["jee-mains.mdx", "jee-advanced.mdx", "neet.mdx"].includes(name)) ||
      (subject === "maths" && ["jee-mains.mdx", "jee-advanced.mdx"].includes(name))) {
    checkExamBank(data, label, subject, chapter, name);
  }
}
for (const subject of Object.keys(required)) {
  const dir = new URL(subject + "/", root);
  if (!await exists(new URL("index.md", dir))) { errors.push(subject + ": missing subject index"); continue; }
  if (subject !== "biology" && !await exists(new URL("formula-sheet.md", dir))) errors.push(subject + ": missing formula sheet");
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { continue; }
  for (const entry of entries.filter(item => item.isDirectory())) {
    const chapter = new URL(entry.name + "/", dir);
    for (const name of required[subject]) {
      await check(new URL(name, chapter), subject + "/" + entry.name + "/" + name, subject, entry.name, name);
    }
    for (const legacy of ["mcqs.mdx", "important-questions.md", "questions.md"]) {
      if (await exists(new URL(legacy, chapter))) errors.push(subject + "/" + entry.name + ": legacy file " + legacy + " remains");
    }
  }
}
const examComponent = new URL("../src/components/ExamBank.astro", import.meta.url);
try {
  const component = await readFile(examComponent, "utf8");
  if (!component.includes("data-bank-review hidden")) errors.push("ExamBank: review panel must start hidden");
  if (!component.includes('data-review-tab="explanation"')) errors.push("ExamBank: missing post-submit Explanation tab");
  if (!component.includes('<th scope="col">Question</th><th scope="col">Explanation</th>')) errors.push("ExamBank: missing Question | Explanation table header");
  if (!component.includes("review.hidden = false")) errors.push("ExamBank: review panel is not revealed after submission");
  if (!component.includes("<n0ct-exam-bank") || !component.includes('customElements.define("n0ct-exam-bank"')) errors.push("ExamBank: registered custom element must match the rendered root tag");
} catch { errors.push("ExamBank: component is missing"); }
if (errors.length) {
  console.error("Content structure check failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Content structure OK: " + count + " required chapter pages checked, including Chemistry/Maths entrance-exam banks and post-submit explanations.");
}
