export type N0ctSearchScope = 'same-page' | 'same-directory' | 'same-parent' | 'global';

export interface NormalizedN0ctSearchConfig {
  maxResults: number;
  minQueryLength: number;
  debounceMs: number;
  proximity: false | {
    priority: N0ctSearchScope[];
    maxParentLevels?: number;
  };
  ranking?: Record<string, unknown>;
}

export interface RankedSearchResult<T> {
  result: T;
  scope: N0ctSearchScope;
  distance: number;
  relevance: number;
}

const DEFAULT_SEARCH_PRIORITY: readonly N0ctSearchScope[] = [
  'same-page',
  'same-directory',
  'same-parent',
  'global',
];

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function pathSegments(value: string, basePath = '/'): string[] {
  let pathname = value || '/';
  try {
    pathname = new URL(pathname, 'https://memory-n0tes.invalid').pathname;
  } catch {
    pathname = pathname.split(/[?#]/, 1)[0] || '/';
  }

  let segments = pathname.split('/').filter(Boolean).map(decodeSegment);
  const baseSegments = basePath.split(/[?#]/, 1)[0].split('/').filter(Boolean).map(decodeSegment);

  if (
    baseSegments.length > 0 &&
    baseSegments.every((segment, index) => segments[index] === segment)
  ) {
    segments = segments.slice(baseSegments.length);
  }

  return segments;
}

/** Normalize a Pagefind URL and remove the configured Astro deployment base path. */
export function normalizeSearchPath(value: string, basePath = '/'): string {
  const segments = pathSegments(value, basePath);
  return segments.length ? '/' + segments.join('/') : '/';
}

function equalSegments(left: string[], right: string[]): boolean {
  return left.length === right.length && left.every((segment, index) => segment === right[index]);
}

function commonPrefixLength(left: string[], right: string[]): number {
  let index = 0;
  while (index < left.length && index < right.length && left[index] === right[index]) index++;
  return index;
}

function classifyPath(
  resultUrl: string,
  currentPath: string,
  basePath: string,
  maxParentLevels?: number,
): { scope: N0ctSearchScope; distance: number } {
  const current = pathSegments(currentPath, basePath);
  const target = pathSegments(resultUrl, basePath);

  if (equalSegments(current, target)) return { scope: 'same-page', distance: 0 };

  const currentDirectory = current.slice(0, -1);
  const targetDirectory = target.slice(0, -1);

  if (
    equalSegments(targetDirectory, currentDirectory) ||
    equalSegments(target, currentDirectory)
  ) {
    return { scope: 'same-directory', distance: 0 };
  }

  const shared = commonPrefixLength(current, target);
  if (shared === 0) return { scope: 'global', distance: Number.POSITIVE_INFINITY };

  const parentLevelsAboveDirectory = Math.max(0, currentDirectory.length - shared);
  if (maxParentLevels !== undefined && parentLevelsAboveDirectory > maxParentLevels) {
    return { scope: 'global', distance: Number.POSITIVE_INFINITY };
  }

  const distance = current.length + target.length - (2 * shared);
  return { scope: 'same-parent', distance };
}

/** Keep the best-ranked occurrence of each canonical page. */
export function dedupeSearchResults<T extends { url: string }>(
  results: T[],
  basePath = '/',
): T[] {
  const seen = new Set<string>();
  const unique: T[] = [];

  for (const result of results) {
    const key = normalizeSearchPath(result.url, basePath);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(result);
  }

  return unique;
}

/** Match Starlight-N0ct's contextual ranking order for the local search component. */
export function rankSearchResults<T extends { url: string }>(
  results: T[],
  currentPath: string,
  config: Pick<NormalizedN0ctSearchConfig, 'proximity'>,
  basePath = '/',
): RankedSearchResult<T>[] {
  const uniqueResults = dedupeSearchResults(results, basePath);

  if (config.proximity === false) {
    return uniqueResults.map((result, relevance) => ({
      result,
      scope: 'global',
      distance: Number.POSITIVE_INFINITY,
      relevance,
    }));
  }

  const maxParentLevels = config.proximity.maxParentLevels;
  const priority = new Map(config.proximity.priority.map((scope, index) => [scope, index]));

  return uniqueResults
    .map((result, relevance) => ({
      result,
      relevance,
      ...classifyPath(result.url, currentPath, basePath, maxParentLevels),
    }))
    .sort((left, right) => {
      const scopeDifference = (priority.get(left.scope) ?? 99) - (priority.get(right.scope) ?? 99);
      if (scopeDifference !== 0) return scopeDifference;

      if (left.scope === 'same-parent' && right.scope === 'same-parent' && left.distance !== right.distance) {
        return left.distance - right.distance;
      }

      return left.relevance - right.relevance;
    });
}
