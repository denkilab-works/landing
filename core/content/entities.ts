/**
 * Entities — lo strato piu' interno.
 *
 * Regola di dipendenza: questo modulo non importa NULLA. Ne' React, ne' `fs`,
 * ne' next-intl, ne' next-mdx-remote. Sono i metadati di contenuto piu' le
 * regole che valgono a prescindere dal fatto che il sito esista o meno.
 *
 * Il corpo renderizzato (React.ReactNode) vive deliberatamente fuori da qui:
 * incastonarlo nell'entita' renderebbe il modello non serializzabile e non
 * costruibile in un test senza un renderer.
 */

/** Un locale supportato dal sito. */
export type Locale = "en" | "fr" | "it";

export const LOCALES: readonly Locale[] = ["en", "fr", "it"] as const;

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Campi comuni a ogni contenuto indirizzabile via URL. */
type ContentBase = {
  /** Identificatore stabile presente nell'URL. */
  readonly id: string;
  /** Locale in cui il contenuto e' stato effettivamente risolto. */
  readonly locale: Locale;
  readonly title: string;
};

export type PostMeta = ContentBase & {
  /** Data ISO-8601 dal frontmatter. */
  readonly date: string;
  readonly category: string;
  readonly excerpt: string;
  readonly image?: string;
  readonly author: string;
  readonly readingTimeMinutes: number;
  readonly tags: readonly string[];
};

export const PROJECT_CATEGORIES = ["mobile", "web", "design"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export function isProjectCategory(value: string): value is ProjectCategory {
  return (PROJECT_CATEGORIES as readonly string[]).includes(value);
}

export type ProjectMeta = ContentBase & {
  readonly category: ProjectCategory;
  readonly description: string;
  readonly image?: string;
  readonly tags: readonly string[];
};

export type PolicyMeta = ContentBase & {
  readonly description: string;
  /** Data ISO-8601 dell'ultimo aggiornamento. */
  readonly lastUpdated: string;
};

/**
 * Regola di business: i post si presentano dal piu' recente al piu' vecchio.
 *
 * Non muta l'array in ingresso — l'ordinamento e' una domanda che si pone al
 * dominio, non un effetto collaterale sul chiamante.
 */
export function sortPostsByRecency<T extends { readonly date: string }>(
  posts: readonly T[],
): T[] {
  return [...posts].sort(
    (a, b) => Date.parse(b.date) - Date.parse(a.date),
  );
}

/**
 * Regola di business: la home mostra al massimo questo numero di post.
 */
export const LATEST_POSTS_COUNT = 3;
