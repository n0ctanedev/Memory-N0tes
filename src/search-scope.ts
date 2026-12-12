import {
  isSearchPathWithinPrefix,
  normalizeSearchPath,
} from '@n0ctanedev/starlight-n0ct/search-ranking';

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
      ? isSearchPathWithinPrefix(result.url, subjectPrefix, basePath)
      : false;
    const belongsToBlog = normalizedBlogPrefix
      ? isSearchPathWithinPrefix(result.url, normalizedBlogPrefix, basePath)
      : false;

    if (subjectPrefix) {
      return belongsToSubject || (includeBlog && belongsToBlog);
    }

    return includeBlog || !belongsToBlog;
  });
}
