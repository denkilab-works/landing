import { describe, expect, it } from "vitest";
import {
  normalizeDate,
  toPolicyMeta,
  toPostMeta,
  toProjectMeta,
} from "./frontmatter";

describe("normalizeDate", () => {
  it("converte un oggetto Date in ISO-8601", () => {
    // gray-matter trasforma automaticamente le date YAML non quotate in Date:
    // il codice precedente le castava a stringa e finiva per renderizzare il
    // toString() di un Date ("Fri May 16 2025 ...").
    expect(normalizeDate(new Date("2025-05-16T00:00:00Z"), "fallback"))
      .toBe("2025-05-16T00:00:00.000Z");
  });

  it("normalizza una data quotata in ISO-8601", () => {
    expect(normalizeDate("2025-05-16", "fallback"))
      .toBe("2025-05-16T00:00:00.000Z");
  });

  it("ripiega sul fallback quando la stringa non e' una data", () => {
    expect(normalizeDate("non una data", "FALLBACK")).toBe("FALLBACK");
  });

  it("ripiega sul fallback per un Date invalido", () => {
    expect(normalizeDate(new Date("bananas"), "FALLBACK")).toBe("FALLBACK");
  });

  it("ripiega sul fallback quando il campo manca", () => {
    expect(normalizeDate(undefined, "FALLBACK")).toBe("FALLBACK");
  });

  it("ripiega sul fallback per un tipo inatteso", () => {
    expect(normalizeDate(20250516, "FALLBACK")).toBe("FALLBACK");
  });
});

describe("toPostMeta", () => {
  it("mappa un frontmatter completo e valido", () => {
    const meta = toPostMeta("context-interviews", "en", {
      title: "Guide to Collecting Feedback for an MVP",
      date: "2025-05-16",
      category: "UI/UX",
      excerpt: "An Approach for Developers",
      image: "/context-views-cover.avif",
      author: "DenkiLab Team",
      readingTime: 6,
      tags: ["MVP", "Design", "User"],
    });

    expect(meta).toEqual({
      id: "context-interviews",
      locale: "en",
      title: "Guide to Collecting Feedback for an MVP",
      date: "2025-05-16T00:00:00.000Z",
      category: "UI/UX",
      excerpt: "An Approach for Developers",
      image: "/context-views-cover.avif",
      author: "DenkiLab Team",
      readingTimeMinutes: 6,
      tags: ["MVP", "Design", "User"],
    });
  });

  it("applica i default quando il frontmatter e' vuoto", () => {
    const meta = toPostMeta("bozza", "it", {});

    expect(meta.title).toBe("Untitled");
    expect(meta.category).toBe("Uncategorized");
    expect(meta.excerpt).toBe("");
    expect(meta.author).toBe("DenkiLab");
    expect(meta.readingTimeMinutes).toBe(5);
    expect(meta.tags).toEqual([]);
    expect(meta.image).toBeUndefined();
  });

  it("rifiuta i valori del tipo sbagliato invece di propagarli", () => {
    // Con i cast `as string` del codice precedente questi valori arrivavano
    // intatti fino al JSX: `title` numerico, `tags` stringa su cui poi veniva
    // chiamato .map(), con crash a runtime.
    const meta = toPostMeta("rotto", "en", {
      title: 42,
      readingTime: "sei",
      tags: "MVP, Design",
      image: 123,
    });

    expect(meta.title).toBe("Untitled");
    expect(meta.readingTimeMinutes).toBe(5);
    expect(meta.tags).toEqual([]);
    expect(meta.image).toBeUndefined();
  });

  it("tratta una stringa di soli spazi come assente", () => {
    expect(toPostMeta("x", "en", { title: "   ", image: "  " }).title)
      .toBe("Untitled");
    expect(toPostMeta("x", "en", { image: "  " }).image).toBeUndefined();
  });

  it("scarta i tag non stringa mantenendo quelli validi", () => {
    expect(toPostMeta("x", "en", { tags: ["MVP", 7, null, "Design"] }).tags)
      .toEqual(["MVP", "Design"]);
  });

  it("arrotonda un readingTime frazionario e rifiuta i non positivi", () => {
    expect(toPostMeta("x", "en", { readingTime: 6.4 }).readingTimeMinutes).toBe(6);
    expect(toPostMeta("x", "en", { readingTime: 0 }).readingTimeMinutes).toBe(5);
    expect(toPostMeta("x", "en", { readingTime: -3 }).readingTimeMinutes).toBe(5);
    expect(toPostMeta("x", "en", { readingTime: Infinity }).readingTimeMinutes).toBe(5);
  });

  it("conserva il locale in cui il contenuto e' stato risolto", () => {
    // Serve allo switcher di lingua: un post richiesto in `it` ma servito in
    // `en` per fallback deve dichiarare `en`.
    expect(toPostMeta("x", "en", {}).locale).toBe("en");
  });
});

describe("toProjectMeta", () => {
  it("mappa un frontmatter completo e valido", () => {
    const meta = toProjectMeta("zyme", "en", {
      title: "ZYME",
      category: "mobile",
      description: "A cross-platform mobile app built with Flutter.",
      image: "/placeholder.svg",
      tags: ["Flutter", "Dart", "Firebase"],
    });

    expect(meta).toEqual({
      id: "zyme",
      locale: "en",
      title: "ZYME",
      category: "mobile",
      description: "A cross-platform mobile app built with Flutter.",
      image: "/placeholder.svg",
      tags: ["Flutter", "Dart", "Firebase"],
    });
  });

  it("accetta ogni categoria valida", () => {
    for (const category of ["mobile", "web", "design"] as const) {
      expect(toProjectMeta("x", "en", { category }).category).toBe(category);
    }
  });

  it("ripiega su 'web' per una categoria non riconosciuta", () => {
    // Il cast `as "mobile" | "web" | "design"` precedente mentiva al
    // compilatore: una categoria inventata nel frontmatter passava e poteva
    // rompere qualunque filtro per categoria.
    expect(toProjectMeta("x", "en", { category: "quantistica" }).category)
      .toBe("web");
  });

  it("applica i default quando il frontmatter e' vuoto", () => {
    const meta = toProjectMeta("x", "fr", {});
    expect(meta.title).toBe("Untitled");
    expect(meta.category).toBe("web");
    expect(meta.description).toBe("");
    expect(meta.tags).toEqual([]);
  });
});

describe("toPolicyMeta", () => {
  it("mappa un frontmatter completo e valido", () => {
    const meta = toPolicyMeta("zyme", "en", {
      title: "Privacy Policy for ZYME",
      description: "Privacy policy for the ZYME application",
      lastUpdated: "2026-02-15",
    });

    expect(meta).toEqual({
      id: "zyme",
      locale: "en",
      title: "Privacy Policy for ZYME",
      description: "Privacy policy for the ZYME application",
      lastUpdated: "2026-02-15T00:00:00.000Z",
    });
  });

  it("applica un titolo di default sensato quando manca", () => {
    expect(toPolicyMeta("x", "en", {}).title).toBe("Privacy Policy");
  });
});
