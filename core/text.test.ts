import { describe, expect, it } from "vitest";
import { splitHeading } from "./text";

describe("splitHeading", () => {
  it("evidenzia l'ultima parola di un titolo di piu' parole", () => {
    expect(splitHeading("Our Services")).toEqual({
      lead: "Our",
      highlight: "Services",
    });
  });

  it("gestisce titoli lunghi", () => {
    expect(splitHeading("Client Testimonials And More")).toEqual({
      lead: "Client Testimonials And",
      highlight: "More",
    });
  });

  it("evidenzia l'intera parola quando il titolo ne contiene una sola", () => {
    expect(splitHeading("Contatti")).toEqual({ lead: "", highlight: "Contatti" });
  });

  it("restituisce stringhe vuote per un titolo vuoto", () => {
    // L'implementazione precedente faceva pop() su un array vuoto e
    // renderizzava la stringa "undefined" nella pagina.
    expect(splitHeading("")).toEqual({ lead: "", highlight: "" });
  });

  it("restituisce stringhe vuote per un titolo di soli spazi", () => {
    expect(splitHeading("   ")).toEqual({ lead: "", highlight: "" });
  });

  it("normalizza gli spazi multipli fra le parole", () => {
    expect(splitHeading("Get   in  Touch")).toEqual({
      lead: "Get in",
      highlight: "Touch",
    });
  });

  it("ignora gli spazi iniziali e finali", () => {
    expect(splitHeading("  I Nostri Servizi  ")).toEqual({
      lead: "I Nostri",
      highlight: "Servizi",
    });
  });
});
