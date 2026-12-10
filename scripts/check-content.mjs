import { readdir, readFile, access } from "node:fs/promises";
import path from "node:path";
const root=new URL("../src/content/docs/topics/",import.meta.url);
const required={
  maths:["index.md","general-mcq.mdx","derivations.md","boards-questions.md","jee-mains.mdx","jee-advanced.mdx"],
  phys:["index.md","general-mcq.mdx","derivations.md","boards-questions.md","jee-mains.mdx","jee-advanced.mdx","neet.mdx"],
  chem:["index.md","general-mcq.mdx","derivations.md","boards-questions.md","jee-mains.mdx","jee-advanced.mdx","neet.mdx"],
  biology:["index.md","general-mcq.mdx","diagrams-and-processes.md","boards-questions.md","neet.mdx"]
};
const errors=[];let count=0;
async function exists(file){try{await access(file);return true}catch{return false}}
async function check(file,label){let data;try{data=await readFile(file,"utf8")}catch{errors.push(label+": missing");return}count++;if(!data.startsWith("---\n"))errors.push(label+": missing frontmatter");if(!/^title:\s*.+$/m.test(data))errors.push(label+": missing title");if(!/^description:\s*.+$/m.test(data))errors.push(label+": missing description");if(file.pathname.endsWith(".mdx"))checkQuiz(data,label)}
function checkQuiz(data,label){const qs=[...data.matchAll(/<Quiz\b([^>]*)>/g)];if(!qs.length)return;const ids=new Set();for(const [i,q] of qs.entries()){const id=(q[1]||"").match(/\bid\s*=\s*"([^"]+)"/)?.[1];if(!id){errors.push(label+": Quiz "+(i+1)+" has no ID");continue}if(ids.has(id))errors.push(label+": duplicate Quiz ID "+id);ids.add(id);if(!/\bautoNumber\s*=\s*\{true\}/.test(q[1]))errors.push(label+": "+id+" missing autoNumber");if(!/\bautoSubmit\s*=\s*\{true\}/.test(q[1]))errors.push(label+": "+id+" missing autoSubmit")}const results=[...data.matchAll(/<QuizResults\b/g)];if(results.length!==1)errors.push(label+": expected exactly one QuizResults");else if(data.indexOf("<QuizResults")<data.lastIndexOf("</Quiz>"))errors.push(label+": QuizResults appears before the final question")}
for(const subject of Object.keys(required)){const dir=new URL(subject+"/",root);if(!await exists(new URL("index.md",dir))){errors.push(subject+": missing subject index");continue}if(subject!=="biology"&&!await exists(new URL("formula-sheet.md",dir)))errors.push(subject+": missing formula sheet");let entries;try{entries=await readdir(dir,{withFileTypes:true})}catch{continue}for(const e of entries.filter(x=>x.isDirectory())){const chapter=new URL(e.name+"/",dir);for(const name of required[subject])await check(new URL(name,chapter),subject+"/"+e.name+"/"+name);for(const legacy of ["mcqs.mdx","important-questions.md","questions.md"])if(await exists(new URL(legacy,chapter)))errors.push(subject+"/"+e.name+": legacy file "+legacy+" remains")}}
if(errors.length){console.error("Content structure check failed:");for(const e of errors)console.error("- "+e);process.exitCode=1}else console.log("Content structure OK: "+count+" required chapter pages checked.");
