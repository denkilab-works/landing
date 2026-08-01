import "server-only";

/**
 * Use Cases — le operazioni che le route invocano.
 *
 * Orchestrano il gateway (I/O) e i mapper (validazione) per produrre Entities.
 * Le route non sanno che esiste un filesystem, ne' che il formato e' MDX.
 *
 * Ogni query e' avvolta in `cache()` di React: `generateMetadata` e il
 * componente pagina chiedono lo stesso contenuto nella stessa richiesta, e
 * prima ognuna delle due ricompilava l'MDX da zero.
 */

import { cache } from "react";
import type React from "react";
import {
  LATEST_POSTS_COUNT,
  sortPostsByRecency,
  type Locale,
  type PolicyMeta,
  type PostMeta,
  type ProjectMeta,
} from "@/core/content/entities";
import {
  toPolicyMeta,
  toPostMeta,
  toProjectMeta,
} from "@/core/content/frontmatter";
import { mdxComponents } from "@/components/content/mdx-components";
import {
  allIdsFor,
  availableLocalesFor,
  compileBody,
  POLICIES,
  POSTS,
  PROJECTS,
  readAllDocuments,
  readDocument,
} from "./mdx-gateway";

/**
 * Un contenuto pronto per la vista: metadati puri piu' il corpo renderizzato.
 *
 * Il corpo vive qui e non nell'Entity, cosi' i metadati restano serializzabili
 * e testabili senza un renderer React.
 */
export type Rendered<TMeta> = {
  readonly meta: TMeta;
  readonly content: React.ReactNode;
};

/* ── Post ──────────────────────────────────────────────────────────────── */

export const getAllPosts = cache(async (locale: Locale): Promise<PostMeta[]> => {
  const docs = readAllDocuments(POSTS, locale);
  return sortPostsByRecency(docs.map((d) => toPostMeta(d.id, d.locale, d.data)));
});

export const getLatestPosts = cache(
  async (locale: Locale): Promise<PostMeta[]> => {
    const posts = await getAllPosts(locale);
    return posts.slice(0, LATEST_POSTS_COUNT);
  },
);

export const getPost = cache(
  async (id: string, locale: Locale): Promise<Rendered<PostMeta> | null> => {
    const doc = readDocument(POSTS, id, locale);
    if (!doc) return null;
    return {
      meta: toPostMeta(doc.id, doc.locale, doc.data),
      content: await compileBody(doc.body),
    };
  },
);

export const getPostLocales = cache(
  async (id: string): Promise<Locale[]> => availableLocalesFor(POSTS, id),
);

export const getAllPostIds = cache(async (): Promise<string[]> =>
  allIdsFor(POSTS),
);

/* ── Progetti ──────────────────────────────────────────────────────────── */

export const getAllProjects = cache(
  async (locale: Locale): Promise<ProjectMeta[]> => {
    const docs = readAllDocuments(PROJECTS, locale);
    return docs.map((d) => toProjectMeta(d.id, d.locale, d.data));
  },
);

export const getProject = cache(
  async (id: string, locale: Locale): Promise<Rendered<ProjectMeta> | null> => {
    const doc = readDocument(PROJECTS, id, locale);
    if (!doc) return null;
    return {
      meta: toProjectMeta(doc.id, doc.locale, doc.data),
      content: await compileBody(doc.body, mdxComponents),
    };
  },
);

export const getProjectLocales = cache(
  async (id: string): Promise<Locale[]> => availableLocalesFor(PROJECTS, id),
);

export const getAllProjectIds = cache(async (): Promise<string[]> =>
  allIdsFor(PROJECTS),
);

/* ── Privacy policy ────────────────────────────────────────────────────── */

export const getPolicy = cache(
  async (id: string, locale: Locale): Promise<Rendered<PolicyMeta> | null> => {
    const doc = readDocument(POLICIES, id, locale);
    if (!doc) return null;
    return {
      meta: toPolicyMeta(doc.id, doc.locale, doc.data),
      content: await compileBody(doc.body),
    };
  },
);

export const getPolicyLocales = cache(
  async (id: string): Promise<Locale[]> => availableLocalesFor(POLICIES, id),
);

export const getAllPolicyIds = cache(async (): Promise<string[]> =>
  allIdsFor(POLICIES),
);
