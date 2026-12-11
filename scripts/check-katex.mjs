import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import katex from "katex";
import "katex/contrib/mhchem";

const root = path.resolve("src/content/docs");
const errors = [];
let expressions = 0;
let files = 0;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const out = [];
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(file));
    else if (/\.(md|mdx)$/i.test(entry.name)) out.push(file);
  }
  return out;
}

function mask(value) {
  return value.replace(/[^\n]/g, " ");
}

function stripCode(source) {
  const tick = String.fromCharCode(96);
  const lines = source.split(/\r?\n/);
  const kept = [];
  let fence = null;

  for (const line of lines) {
    const trimmed = line.trimStart();
    const ch = trimmed[0];
    let n = 0;
    while (trimmed[n] === ch && (ch === tick || ch === "~")) n++;
    const isFence = n >= 3 && (ch === tick || ch === "~");

    if (fence) {
      kept.push(mask(line));
      if (isFence && ch === fence.ch && n >= fence.n) fence = null;
      continue;
    }
    if (isFence) {
      fence = { ch, n };
      kept.push(mask(line));
      continue;
    }
    kept.push(line);
  }

  let text = kept.join("\n").replace(/<!--[\s\S]*?-->/g, match => mask(match));
  let output = "";
  for (let i = 0; i < text.length;) {
    if (text[i] !== tick) {
      output += text[i++];
      continue;
    }
    let n = 1;
    while (text[i + n] === tick) n++;
    const delimiter = tick.repeat(n);
    const end = text.indexOf(delimiter, i + n);
    if (end < 0) {
      output += text.slice(i, i + n);
      i += n;
      continue;
    }
    output += mask(text.slice(i, end + n));
    i = end + n;
  }
  return output;
}

function isEscaped(text, index) {
  let slashes = 0;
  for (let i = index - 1; i >= 0 && text[i] === "\\"; i--) slashes++;
  return slashes % 2 === 1;
}

function lineAt(text, index) {
  return text.slice(0, index).split("\n").length;
}

function checkFile(source, filename) {
  const text = stripCode(source);
  const outside = text.split("");
  const mathRanges = [];

  for (let i = 0; i < text.length; i++) {
    if (text[i] === "\\" && (text[i + 1] === "(" || text[i + 1] === "[") && !isEscaped(text, i)) {
      errors.push(filename + ":" + lineAt(text, i) + ": legacy \\( \\) or \\[ \\] delimiter; use single-dollar KaTeX");
    }

    if (text[i] !== "$" || isEscaped(text, i)) continue;

    if (text[i + 1] === "$" || text[i - 1] === "$") {
      errors.push(filename + ":" + lineAt(text, i) + ": doubled $$ delimiter is not allowed");
      continue;
    }

    let end = -1;
    for (let j = i + 1; j < text.length; j++) {
      if (text[j] === "$" && !isEscaped(text, j) && text[j + 1] !== "$" && text[j - 1] !== "$") {
        end = j;
        break;
      }
    }

    if (end < 0) {
      errors.push(filename + ":" + lineAt(text, i) + ": unmatched dollar delimiter");
      break;
    }

    const tex = text.slice(i + 1, end).trim();
    const openingLine = text.slice(text.lastIndexOf("\n", i - 1) + 1, i).trim();
    const closingLineEnd = text.indexOf("\n", end + 1);
    const closingTail = text.slice(end + 1, closingLineEnd < 0 ? text.length : closingLineEnd).trim();
    const display = openingLine === "" && closingTail === "";
    expressions++;

    if (!tex) errors.push(filename + ":" + lineAt(text, i) + ": empty math expression");
    if (display && tex.includes("\n") && !/\\begin\{(?:aligned|gathered|cases|array|matrix|pmatrix|bmatrix|vmatrix|Vmatrix)\}/.test(tex)) {
      errors.push(filename + ":" + lineAt(text, i) + ": multiline display must use an aligned, gathered, cases or matrix environment");
    }
    if (display && tex.split("\n").some(row => /^\s*=/.test(row))) {
      errors.push(filename + ":" + lineAt(text, i) + ": display-math row starts with equals; use an aligned column");
    }

    try {
      katex.renderToString(tex, {
        displayMode: display,
        throwOnError: true,
        strict: "error",
        trust: false
      });
    } catch (error) {
      errors.push(filename + ":" + lineAt(text, i) + ": " + (error instanceof Error ? error.message : String(error)) +
        " [" + tex.slice(0, 160).replace(/\s+/g, " ") + "]");
    }

    mathRanges.push([i, end]);
    for (let j = i; j <= end; j++) if (outside[j] !== "\n") outside[j] = " ";
    i = end;
  }

  const plain = outside.join("");
  const rawCommand = /\\(?:frac|dfrac|tfrac|sqrt|sum|prod|lim|partial|Delta|theta|pi|alpha|beta|gamma|mathrm|text|ce|boxed|begin|end|cdot|times|div|pm|mp|neq|leq|geq|infty|vec|mathbf|mathbb|overline|underline|left|right|operatorname|sin|cos|tan|cot|sec|csc|log|ln|exp|angle|mu|sigma|omega|epsilon|rho|phi|psi|lambda|Gamma|cdots|dots)\b/;
  const raw = rawCommand.exec(plain);
  if (raw) errors.push(filename + ":" + lineAt(text, raw.index) + ": raw TeX command outside math delimiters: " + raw[0]);
}

for (const file of await walk(root)) {
  files++;
  const relative = path.relative(process.cwd(), file);
  checkFile(await readFile(file, "utf8"), relative);
}

if (errors.length) {
  console.error("KaTeX lint failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("KaTeX lint OK: " + expressions + " expressions compiled across " + files + " Markdown/MDX files.");
}
