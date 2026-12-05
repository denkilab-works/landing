import "server-only";

/**
 * Frameworks & Drivers — l'unico modulo che parla con il filesystem e con MDX.
 *
 * Sostituisce la meccanica I/O triplicata di lib/blog.tsx, lib/portfolio.tsx e
 * lib/policies.ts. Normalizzando i nomi, quei tre file erano identici tranne
 * che per la forma del frontmatter e per il layout su disco: entrambi qui sono
 * parametri, non copie.
 *
 * `import "server-only"` e' la guardia che impedisce a questo modulo — e quindi
 * a `fs` — di finire per errore in un bundle client.
 */

import fs from "node:fs";
import path from "node:path";
import type React from "react";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import type { MDXComponents } from "mdx/types";
import remarkGfm from "remark-gfm";
import type { Locale } from "@/core/content/entities";
import { keepSupportedLocales, resolveLocale } from "@/core/content/locale-resolution";
import type { Frontmatter } from "@/core/content/frontmatter";

/**
 * Come una collezione dispone i suoi file su disco.
 *
 * - `localeFirst`: <root>/<locale>/<id>.<ext>   (posts, projects)
 * - `idFirst`:     <root>/<id>/<locale>.<ext>   (policies)
 */
export type ContentLayout = "localeFirst" | "idFirst";

export type CollectionConfig = {
  /** Directory radice, relativa a process.cwd(). */
  readonly directory: string;
  readonly layout: ContentLayout;
  readonly extension: ".mdx" | ".md";
};

export const POSTS: CollectionConfig = {
  directory: "posts",
  layout: "localeFirst",
  extension: ".mdx",
};

export const PROJECTS: CollectionConfig = {
  directory: "projects",
  layout: "localeFirst",
  extension: ".mdx",
};

export const POLICIES: CollectionConfig = {
  directory: "policies",
  layout: "idFirst",
  extension: ".md",
};

/** Un documento grezzo letto dal disco: metadati non ancora validati + corpo. */
export type RawDocument = {
  readonly id: string;
  readonly locale: Locale;
  readonly data: Frontmatter;
  readonly body: string;
};

function rootOf(config: CollectionConfig): string {
  // Le cartelle di contenuto sono gia' tracciate da `outputFileTracingIncludes` in next.config.mjs:
  // senza l'ignore Turbopack includerebbe l'intero progetto nel bundle server.
  return path.join(/*turbopackIgnore: true*/ process.cwd(), config.directory);
}

function filePathFor(
  config: CollectionConfig,
  id: string,
  locale: Locale,
): string {
  const root = rootOf(config);
  return config.layout === "localeFirst"
    ? path.join(root, locale, `${id}${config.extension}`)
    : path.join(root, id, `${locale}${config.extension}`);
}

function readDirSafe(dir: string): string[] {
  try {
    return fs.readdirSync(dir);
  } catch {
    return [];
  }
}

function stripExtension(fileName: string, extension: string): string {
  return fileName.endsWith(extension)
    ? fileName.slice(0, -extension.length)
    : fileName;
}

/**
 * Elenca i locali in cui un contenuto esiste davvero.
 *
 * A differenza del codice precedente, i nomi di directory vengono validati
 * contro i locali supportati: una cartella spuria non diventa piu' un link
 * rotto nello switcher di lingua.
 */
export function availableLocalesFor(
  config: CollectionConfig,
  id: string,
): Locale[] {
  if (config.layout === "idFirst") {
    const names = readDirSafe(path.join(rootOf(config), id))
      .filter((f) => f.endsWith(config.extension))
      .map((f) => stripExtension(f, config.extension));
    return keepSupportedLocales(names);
  }

  const candidates = keepSupportedLocales(readDirSafe(rootOf(config)));
  return candidates.filter((locale) =>
    fs.existsSync(filePathFor(config, id, locale)),
  );
}

/** Elenca gli identificatori presenti in una collezione, in tutti i locali. */
export function allIdsFor(config: CollectionConfig): string[] {
  const root = rootOf(config);

  if (config.layout === "idFirst") {
    return readDirSafe(root).filter((entry) => {
      try {
        return fs.statSync(path.join(root, entry)).isDirectory();
      } catch {
        return false;
      }
    });
  }

  const ids = new Set<string>();
  for (const locale of keepSupportedLocales(readDirSafe(root))) {
    for (const file of readDirSafe(path.join(root, locale))) {
      if (file.endsWith(config.extension)) {
        ids.add(stripExtension(file, config.extension));
      }
    }
  }
  return [...ids].sort();
}

/** Legge un documento, applicando il fallback di locale. Non compila MDX. */
export function readDocument(
  config: CollectionConfig,
  id: string,
  requested: Locale,
): RawDocument | null {
  const resolved = resolveLocale(requested, availableLocalesFor(config, id));
  if (resolved === null) return null;

  try {
    const raw = fs.readFileSync(filePathFor(config, id, resolved), "utf8");
    const { data, content } = matter(raw);
    return { id, locale: resolved, data, body: content };
  } catch {
    return null;
  }
}

/**
 * Legge tutti i documenti di una collezione per un locale, con fallback per
 * singolo documento.
 *
 * Non compila MDX: elencare i post per costruire una griglia di card non deve
 * costare la compilazione di ogni corpo. Era uno degli sprechi del codice
 * precedente, dove `getAllPosts` compilava ogni MDX anche solo per ricavare
 * gli slug in `generateStaticParams`.
 */
export function readAllDocuments(
  config: CollectionConfig,
  requested: Locale,
): RawDocument[] {
  return allIdsFor(config)
    .map((id) => readDocument(config, id, requested))
    .filter((doc): doc is RawDocument => doc !== null);
}

/**
 * Compila un corpo MDX in nodi React.
 *
 * `remarkGfm` e' applicato a TUTTE le collezioni. Prima era attivo solo per le
 * privacy policy, quindi tabelle e task list funzionavano li' ma fallivano
 * silenziosamente nei post del blog — una divergenza non documentata fra copie
 * dello stesso codice.
 *
 * La mappa dei componenti arriva dal chiamante: senza, un `<Screenshots />` nel
 * markup verrebbe compilato come tag HTML sconosciuto e sparirebbe in silenzio.
 */
export async function compileBody(
  body: string,
  components: MDXComponents = {},
): Promise<React.ReactNode> {
  const { content } = await compileMDX({
    source: body,
    components,
    options: {
      parseFrontmatter: false,
      // Contenuti versionati nel repo, non input utente: le prop JS (`items={[...]}`) servono a <Screenshots />.
      blockJS: false,
      mdxOptions: { remarkPlugins: [remarkGfm] },
    },
  });
  return content;
}
