import { normalizeSearchPath } from './search-ranking.js';

function isWithinPrefix(value: string, prefix: string, basePath: string): boolean {
  const normalizedPrefix = normalizeSearchPath('/' + prefix.split('/').filter(Boolean).join('/'), basePath);
  const normalizedValue = normalizeSearchPath(value, basePath);
  return normalizedValue === normalizedPrefix || normalizedValue.startsWith(normalizedPrefix + '/');
}

/**
 * Scope documentation results to the subject currently being viewed.
 * The optional Blog toggle adds Blog entries without opening results from other subjects.
 */
export function filterSubjectScopedResults<T extends { url: string }>(
  results: T[],
  currentPath: string,
  basePath: string,
  includeBlog: boolean,
  blogPrefix?: string,
): T[] {
  const normalizedCurrentPath = normalizeSearchPath(currentPath, basePath);
  const subjectMatch = /^\/topics\/([^/]+)(?:\/|$)/.exec(normalizedCurrentPath);
  const subjectPrefix = subjectMatch ? '/topics/' + subjectMatch[1] : undefined;
  const normalizedBlogPrefix = blogPrefix?.split('/').filter(Boolean).join('/');

  return results.filter((result) => {
    const belongsToSubject = subjectPrefix
      ? isWithinPrefix(result.url, subjectPrefix, basePath)
      : false;
    const belongsToBlog = normalizedBlogPrefix
      ? isWithinPrefix(result.url, normalizedBlogPrefix, basePath)
      : false;

    if (subjectPrefix) {
      return belongsToSubject || (includeBlog && belongsToBlog);
    }

    return includeBlog || !belongsToBlog;
  });
}

export interface SearchSectionLike {
  url: string;
  title?: string;
  excerpt?: string;
  plain_excerpt?: string;
}

function canonicalSearchPath(value: string, basePath: string): string {
  return normalizeSearchPath(value, basePath)
    .replace(/\\/index(?:\\.html?)?$/i, '')
    .replace(/\\.html?$/i, '') || '/';
}

function sectionIdentity(value: string, basePath: string): string {
  let hash = '';
  try {
    hash = new URL(value, 'https://memory-n0tes.invalid').hash;
  } catch {
    hash = value.split('#')[1] ? '#' + value.split('#')[1] : '';
  }
  return canonicalSearchPath(value, basePath) + hash;
}

/**
 * Consolidate repeated Pagefind hits before display. Preserve the first (best-ranked)
 * page card while merging unique section matches from duplicate hits for that page.
 */
export function dedupeSubjectSearchEntries<
  T extends { url: string; excerpt?: string; sub_results?: SearchSectionLike[] }
>(results: T[], basePath = '/'): T[] {
  const entries = new Map<string, T>();

  for (const result of results) {
    const key = canonicalSearchPath(result.url, basePath);
    const existing = entries.get(key);
    if (!existing) {
      entries.set(key, {
        ...result,
        sub_results: result.sub_results ? [...result.sub_results] : [],
      } as T);
      continue;
    }

    const mergedSections = new Map<string, SearchSectionLike>();
    for (const section of [...(existing.sub_results ?? []), ...(result.sub_results ?? [])]) {
      const sectionKey = sectionIdentity(section.url, basePath);
      if (!mergedSections.has(sectionKey)) mergedSections.set(sectionKey, section);
    }

    entries.set(key, {
      ...existing,
      excerpt: existing.excerpt || result.excerpt,
      sub_results: [...mergedSections.values()],
    } as T);
  }

  return [...entries.values()];
}
