import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  LOCALES,
  isLocale,
  isProjectCategory,
  sortPostsByRecency,
} from "./entities";

describe("isLocale", () => {
  it("riconosce ogni locale supportato", () => {
    for (const locale of LOCALES) {
      expect(isLocale(locale)).toBe(true);
    }
  });

  it("rifiuta i locali non supportati", () => {
    expect(isLocale("de")).toBe(false);
    expect(isLocale("EN")).toBe(false);
    expect(isLocale("")).toBe(false);
  });

  it("dichiara un locale di default che e' esso stesso supportato", () => {
    // Invariante: rende impossibile che il fallback punti a una lingua
    // inesistente.
    expect(isLocale(DEFAULT_LOCALE)).toBe(true);
  });
});

describe("isProjectCategory", () => {
  it("riconosce le categorie valide", () => {
    expect(isProjectCategory("mobile")).toBe(true);
    expect(isProjectCategory("web")).toBe(true);
    expect(isProjectCategory("design")).toBe(true);
  });

  it("rifiuta le categorie sconosciute", () => {
    expect(isProjectCategory("backend")).toBe(false);
    expect(isProjectCategory("")).toBe(false);
  });
});

describe("sortPostsByRecency", () => {
  it("ordina dal piu' recente al piu' vecchio", () => {
    const sorted = sortPostsByRecency([
      { date: "2024-01-01T00:00:00.000Z", id: "vecchio" },
      { date: "2026-03-01T00:00:00.000Z", id: "nuovo" },
      { date: "2025-05-16T00:00:00.000Z", id: "medio" },
    ]);

    expect(sorted.map((p) => p.id)).toEqual(["nuovo", "medio", "vecchio"]);
  });

  it("non muta l'array in ingresso", () => {
    // L'ordinamento e' una domanda posta al dominio, non un effetto collaterale
    // sul chiamante: `Array.prototype.sort` muta, e il codice precedente lo
    // applicava direttamente al risultato di un map.
    const input = [
      { date: "2024-01-01T00:00:00.000Z", id: "a" },
      { date: "2026-01-01T00:00:00.000Z", id: "b" },
    ];
    const snapshot = input.map((p) => p.id);

    sortPostsByRecency(input);

    expect(input.map((p) => p.id)).toEqual(snapshot);
  });

  it("gestisce liste vuote e a elemento singolo", () => {
    expect(sortPostsByRecency([])).toEqual([]);
    expect(sortPostsByRecency([{ date: "2025-01-01T00:00:00.000Z" }]))
      .toHaveLength(1);
  });

  it("mantiene entrambi i post quando le date coincidono", () => {
    const sorted = sortPostsByRecency([
      { date: "2025-01-01T00:00:00.000Z", id: "a" },
      { date: "2025-01-01T00:00:00.000Z", id: "b" },
    ]);

    expect(sorted).toHaveLength(2);
  });
});
