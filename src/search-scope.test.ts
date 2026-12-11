import { describe, expect, it } from 'vitest';
import {
  dedupeSubjectSearchEntries,
  filterSubjectScopedResults,
} from './search-scope.js';
import { rankSearchResults } from './search-ranking.js';

describe('subject-scoped search', () => {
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

  it('keeps only the active subject and hides Blog by default', () => {
    const results = filterSubjectScopedResults(
      pages,
      '/memory-n0tes/topics/maths/integrals/',
      basePath,
      false,
      'blog',
    );

    expect(results.map((page) => page.title)).toEqual(['Integrals']);
  });

  it('adds Blog entries when requested without leaking other subjects', () => {
    const results = filterSubjectScopedResults(
      pages,
      '/memory-n0tes/topics/maths/integrals/',
      basePath,
      true,
      'blog',
    );

    expect(results.map((page) => page.title)).toEqual(['Integrals', 'Study updates']);
    expect(results.some((page) => page.title === 'Electric Charges and Fields')).toBe(false);
  });

  it('normalizes nested prefixes and respects the configured base path', () => {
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

    expect(results.map((page) => page.title)).toEqual(['Maths', 'Nested maths']);
  });
});

describe('duplicate search result protection', () => {
  it('collapses exact URL, query, fragment, trailing slash, and index.html aliases', () => {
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

    expect(entries).toHaveLength(1);
    expect(entries[0]?.title).toBe('Integrals');
    expect(entries[0]?.excerpt).toBe('Best-ranked excerpt');
    expect(entries[0]?.sub_results?.map((section) => section.title)).toEqual([
      'Substitution',
      'Definite integrals',
    ]);
  });

  it('still produces one page card after the independent ranking dedupe pass', () => {
    const duplicateHits = [
      { url: '/memory-n0tes/topics/maths/integrals/', title: 'Integrals' },
      { url: '/memory-n0tes/topics/maths/integrals/index.html?source=alternate', title: 'Integrals duplicate' },
    ];
    const firstPass = dedupeSubjectSearchEntries(duplicateHits, basePath);
    const secondPass = rankSearchResults(firstPass, '/memory-n0tes/topics/maths/', {
      proximity: false,
    }, basePath);

    expect(firstPass).toHaveLength(1);
    expect(secondPass).toHaveLength(1);
    expect(secondPass[0]?.result.title).toBe('Integrals');
  });

  it('does not collapse different pages or different section anchors', () => {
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

    expect(entries).toHaveLength(2);
    expect(entries[0]?.sub_results).toHaveLength(2);
  });
});
