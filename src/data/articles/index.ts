import type { Article } from './types';
import { someAssemblyRequired } from './some-assembly-required';

/**
 * Registry of articles, keyed by slug. To add one: write its data file (copy
 * `some-assembly-required.ts`), import it here and add it to the map. The page
 * (`/writing/{slug}`) is already data-driven.
 */
export const articles: Record<string, Article> = {
  [someAssemblyRequired.slug]: someAssemblyRequired,
};

export function getArticle(slug: string | undefined): Article | undefined {
  return slug ? articles[slug] : undefined;
}

export type { Article };
