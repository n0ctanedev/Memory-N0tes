import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

// Exercise the subject-scope helper against the real public Starlight-N0ct helpers.
const compilerOptions = {
  module: ts.ModuleKind.ES2022,
  target: ts.ScriptTarget.ES2022,
};
const scopeSource = await readFile(new URL('../src/search-scope.ts', import.meta.url), 'utf8');
const packageUrl = import.meta.resolve('@n0ctanedev/starlight-n0ct');
const scopeJavaScript = ts.transpileModule(scopeSource, {
  compilerOptions,
  fileName: 'search-scope.ts',
}).outputText.replace(
  "from '@n0ctanedev/starlight-n0ct'",
  "from '" + packageUrl + "'",
);
if (!scopeJavaScript.includes(packageUrl)) {
  throw new Error('Unable to link subject scoping to the Starlight-N0ct package.');
}
const scopeUrl = 'data:text/javascript;base64,' + Buffer.from(scopeJavaScript).toString('base64');
const { filterSubjectScopedResults } = await import(scopeUrl);

const basePath = '/memory-n0tes/';
const pages = [
  {
    url: '/memory-n0tes/topics/maths/integrals/',
    title: 'Integrals',
  },
  {
    url: '/memory-n0tes/topics/phys/electric-charges-and-fields/',
    title: 'Electric Charges and Fields',
  },
  {
    url: '/memory-n0tes/blog/first-post/',
    title: 'Study updates',
  },
];

test('search on a Maths page only returns Maths pages by default', () => {
  const results = filterSubjectScopedResults(
    pages,
    '/memory-n0tes/topics/maths/integrals/',
    basePath,
    false,
    'blog',
  );
  assert.deepEqual(results.map((page) => page.title), ['Integrals']);
});

test('the Blog checkbox adds Blog without leaking other subjects', () => {
  const results = filterSubjectScopedResults(
    pages,
    '/memory-n0tes/topics/maths/integrals/',
    basePath,
    true,
    'blog',
  );
  assert.deepEqual(results.map((page) => page.title), ['Integrals', 'Study updates']);
});

test('subject matching includes nested chapter routes but not similarly prefixed subjects', () => {
  const results = filterSubjectScopedResults(
    [
      { url: '/memory-n0tes/topics/maths/integrals/', title: 'Maths' },
      { url: '/memory-n0tes/topics/maths/integrals/advanced/', title: 'Nested maths' },
      { url: '/memory-n0tes/topics/maths-extra/integrals/', title: 'Other subject' },
    ],
    '/memory-n0tes/topics/maths/integrals/',
    basePath,
    false,
  );
  assert.deepEqual(results.map((page) => page.title), ['Maths', 'Nested maths']);
});
