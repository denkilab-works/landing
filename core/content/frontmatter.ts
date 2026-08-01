/**
 * Interface Adapters — conversione fra il formato esterno (frontmatter YAML,
 * cioe' `Record<string, unknown>`) e le Entities interne.
 *
 * Il codice precedente usava cast (`data.title as string`) che non validano
 * nulla: un frontmatter con `title: 42` o `tags: "a, b"` passava il compilatore
 * e falliva a runtime, oppure produceva `undefined` silenziosamente.
 *
 * Queste funzioni sono pure e sincrone: nessun I/O, quindi ogni caso limite e'
 * testabile passando un oggetto letterale.
 */

import {
  DEFAULT_LOCALE,
  isProjectCategory,
  type Locale,
  type PolicyMeta,
  type PostMeta,
  type ProjectCategory,
  type ProjectMeta,
} from "./entities";

export type Frontmatter = Record<string, unknown>;

function asString(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() !== "" ? value : fallback;
}

function asOptionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

function asPositiveInt(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? Math.round(value)
    : fallback;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((entry): entry is string => typeof entry === "string");
}

/**
 * Normalizza una data di frontmatter in ISO-8601.
 *
 * gray-matter converte automaticamente le date YAML non quotate in oggetti
 * `Date`, mentre quelle quotate restano stringhe: entrambi i casi vanno
 * gestiti, altrimenti il rendering mostra il toString() di un Date.
 */
export function normalizeDate(value: unknown, fallbackIso: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    if (!Number.isNaN(parsed)) return new Date(parsed).toISOString();
  }
  return fallbackIso;
}

const UNKNOWN_DATE_ISO = "1970-01-01T00:00:00.000Z";

export function toPostMeta(
  id: string,
  locale: Locale,
  data: Frontmatter,
): PostMeta {
  return {
    id,
    locale,
    title: asString(data.title, "Untitled"),
    date: normalizeDate(data.date, UNKNOWN_DATE_ISO),
    category: asString(data.category, "Uncategorized"),
    excerpt: asString(data.excerpt, ""),
    image: asOptionalString(data.image),
    author: asString(data.author, "DenkiLab"),
    readingTimeMinutes: asPositiveInt(data.readingTime, 5),
    tags: asStringArray(data.tags),
  };
}

const DEFAULT_PROJECT_CATEGORY: ProjectCategory = "web";

export function toProjectMeta(
  id: string,
  locale: Locale,
  data: Frontmatter,
): ProjectMeta {
  const rawCategory = asString(data.category, DEFAULT_PROJECT_CATEGORY);

  return {
    id,
    locale,
    title: asString(data.title, "Untitled"),
    category: isProjectCategory(rawCategory)
      ? rawCategory
      : DEFAULT_PROJECT_CATEGORY,
    description: asString(data.description, ""),
    image: asOptionalString(data.image),
    tags: asStringArray(data.tags),
  };
}

export function toPolicyMeta(
  id: string,
  locale: Locale,
  data: Frontmatter,
): PolicyMeta {
  return {
    id,
    locale,
    title: asString(data.title, "Privacy Policy"),
    description: asString(data.description, ""),
    lastUpdated: normalizeDate(data.lastUpdated, UNKNOWN_DATE_ISO),
  };
}

export { DEFAULT_LOCALE };
