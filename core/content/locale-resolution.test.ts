import { describe, expect, it } from "vitest";
import { keepSupportedLocales, resolveLocale } from "./locale-resolution";

describe("resolveLocale", () => {
  it("preferisce il locale richiesto quando il contenuto esiste in quella lingua", () => {
    expect(resolveLocale("it", ["en", "fr", "it"])).toBe("it");
  });

  it("ripiega sul locale di default quando il contenuto manca nella lingua richiesta", () => {
    expect(resolveLocale("fr", ["en"])).toBe("en");
  });

  it("restituisce null quando il contenuto non esiste in nessuna lingua", () => {
    // Il chiamante decide che questo sia un 404: la regola di dominio si
    // limita a dire che non c'e' nulla da servire.
    expect(resolveLocale("it", [])).toBeNull();
  });

  it("restituisce null quando il contenuto esiste solo in lingue diverse dalla richiesta e dal default", () => {
    // Caso che il codice precedente sbagliava: la ricorsione su defaultLocale
    // arrivava a readFileSync su un percorso inesistente e finiva nel catch,
    // producendo null per un motivo accidentale invece che per decisione.
    expect(resolveLocale("it", ["fr"])).toBeNull();
  });

  it("serve il locale di default direttamente, senza passare dal fallback", () => {
    expect(resolveLocale("en", ["en", "it"])).toBe("en");
  });

  it("non ripiega quando il default non e' fra i disponibili ma la richiesta si'", () => {
    expect(resolveLocale("fr", ["fr", "it"])).toBe("fr");
  });
});

describe("keepSupportedLocales", () => {
  it("tiene i locali supportati preservando l'ordine", () => {
    expect(keepSupportedLocales(["en", "fr", "it"])).toEqual(["en", "fr", "it"]);
  });

  it("scarta le directory che non sono locali supportati", () => {
    // Regressione concreta: prima una cartella spuria finiva nello switcher
    // di lingua come link rotto.
    expect(keepSupportedLocales([".DS_Store", "en", "backup", "de", "it"]))
      .toEqual(["en", "it"]);
  });

  it("restituisce un array vuoto quando nessun nome e' un locale", () => {
    expect(keepSupportedLocales(["node_modules", ".git"])).toEqual([]);
  });

  it("gestisce l'assenza di directory", () => {
    expect(keepSupportedLocales([])).toEqual([]);
  });
});
