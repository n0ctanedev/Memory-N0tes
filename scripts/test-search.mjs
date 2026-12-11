import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';

// Bundle the same TypeScript helpers imported by the search component. This
// makes the regression tests executable with Node's built-in test runner and
// avoids adding a separate test framework to the notes site.
const bundled = await build({
  stdin: {
    contents: [
      "export { filterSubjectScopedResults, dedupeSubjectSearchEntries } from './src/search-scope.ts';",
      "export { rankSearchResults } from './src/search-ranking.ts';",
    ].join('\n'),
    resolveDir: process.cwd(),
    sourcefile: 'search-regression-tests.ts',
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
});
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(bundled.outputFiles[0].text).toString('base64');
const {
  filterSubjectScopedResults,
  dedupeSubjectSearchEntries,
  rankSearchResults,
} = await import(moduleUrl);

const basePath = '/memory-n0tes/';
const pages = [
  {
    url: '/memory-n0tes/topics/maths/integrals/',
    title: 'Integrals',
    sub_results: [{ url: '/memory-n0tes/topics/maths/integrals/#substitution', title: 'Substitution' }],
  },
  {
    url: '/memory-n0tes/topics/phys/electric-charges-and-fields/',
    title: 'Electric Charges and Fields',
    sub_results: [],
  },
  {
    url: '/memory-n0tes/blog/first-post/',
    title: 'Study updates',
    sub_results: [],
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

test('duplicate Pagefind page aliases collapse and their unique section matches merge', () => {
  const entries = dedupeSubjectSearchEntries([
    {
      url: '/memory-n0tes/topics/maths/integrals/?q=integral#overview',
      title: 'Integrals',
      excerpt: 'Best-ranked excerpt',
      sub_results: [
        { url: '/memory-n0tes/topics/maths/integrals/#substitution', title: 'Substitution' },
      ],
    },
    {
      url: '/memory-n0tes/topics/maths/integrals/index.html?q=integral#duplicate',
      title: 'Integrals duplicate',
      excerpt: 'Second excerpt',
      sub_results: [
        { url: '/memory-n0tes/topics/maths/integrals/#substitution', title: 'Substitution duplicate' },
        { url: '/memory-n0tes/topics/maths/integrals/#definite-integrals', title: 'Definite integrals' },
      ],
    },
  ], basePath);

  assert.equal(entries.length, 1);
  assert.equal(entries[0].title, 'Integrals');
  assert.equal(entries[0].excerpt, 'Best-ranked excerpt');
  assert.deepEqual(entries[0].sub_results.map((section) => section.title), [
    'Substitution',
    'Definite integrals',
  ]);
});

test('the contextual ranking pass independently deduplicates page aliases', () => {
  const firstPass = dedupeSubjectSearchEntries([
    { url: '/memory-n0tes/topics/maths/integrals/', title: 'Integrals' },
    { url: '/memory-n0tes/topics/maths/integrals/index.html?source=alternate', title: 'Duplicate' },
  ], basePath);
  const secondPass = rankSearchResults(firstPass, '/memory-n0tes/topics/maths/', {
    proximity: false,
  }, basePath);

  assert.equal(firstPass.length, 1);
  assert.equal(secondPass.length, 1);
  assert.equal(secondPass[0].result.title, 'Integrals');
});

test('different result pages and different section anchors remain distinct', () => {
  const entries = dedupeSubjectSearchEntries([
    {
      url: '/memory-n0tes/topics/maths/integrals/',
      title: 'Integrals',
      sub_results: [
        { url: '/memory-n0tes/topics/maths/integrals/#substitution', title: 'Substitution' },
        { url: '/memory-n0tes/topics/maths/integrals/#by-parts', title: 'Integration by parts' },
      ],
    },
    {
      url: '/memory-n0tes/topics/maths/probability/',
      title: 'Probability',
      sub_results: [],
    },
  ], basePath);

  assert.equal(entries.length, 2);
  assert.equal(entries[0].sub_results.length, 2);
});
