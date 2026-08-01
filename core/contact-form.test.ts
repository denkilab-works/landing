import { describe, expect, it } from "vitest";
import {
  buildMailtoUrl,
  isSubmittable,
  isValidEmail,
  validateContactDraft,
  type ContactDraft,
} from "./contact-form";

const valid: ContactDraft = {
  name: "Giulia Rossi",
  email: "giulia@example.com",
  subject: "Nuova app Flutter",
  message: "Vorrei parlarvi di un progetto mobile per la mia azienda.",
};

describe("isValidEmail", () => {
  it("accetta indirizzi ben formati", () => {
    expect(isValidEmail("info@denkilab.com")).toBe(true);
    expect(isValidEmail("nome.cognome+tag@sub.dominio.it")).toBe(true);
  });

  it("rifiuta indirizzi senza chiocciola, dominio o TLD", () => {
    expect(isValidEmail("nonunaemail")).toBe(false);
    expect(isValidEmail("manca@dominio")).toBe(false);
    expect(isValidEmail("@example.com")).toBe(false);
    expect(isValidEmail("spazio @example.com")).toBe(false);
  });

  it("rifiuta la stringa vuota", () => {
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail("   ")).toBe(false);
  });

  it("ignora gli spazi ai bordi", () => {
    expect(isValidEmail("  info@denkilab.com  ")).toBe(true);
  });

  it("rifiuta indirizzi oltre il limite di lunghezza", () => {
    expect(isValidEmail(`${"a".repeat(250)}@example.com`)).toBe(false);
  });
});

describe("validateContactDraft", () => {
  it("non segnala errori su una bozza valida", () => {
    expect(validateContactDraft(valid)).toEqual({});
  });

  it("segnala i campi obbligatori vuoti", () => {
    const errors = validateContactDraft({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    expect(errors).toEqual({
      name: "required",
      email: "required",
      subject: "required",
      message: "required",
    });
  });

  it("distingue email mancante da email malformata", () => {
    expect(validateContactDraft({ ...valid, email: "" }).email).toBe("required");
    expect(validateContactDraft({ ...valid, email: "abc" }).email).toBe(
      "invalidEmail",
    );
  });

  it("tratta gli spazi come contenuto assente", () => {
    // Il form precedente si affidava all'attributo `required` dell'HTML, che
    // considera valida una stringa di soli spazi.
    expect(validateContactDraft({ ...valid, name: "   " }).name).toBe("required");
  });

  it("rifiuta messaggi troppo brevi per essere utili", () => {
    expect(validateContactDraft({ ...valid, message: "ciao" }).message).toBe(
      "required",
    );
  });

  it("accetta un messaggio esattamente alla lunghezza minima", () => {
    expect(validateContactDraft({ ...valid, message: "a".repeat(10) }).message)
      .toBeUndefined();
  });
});

describe("isSubmittable", () => {
  it("e' vero solo quando nessun campo ha errori", () => {
    expect(isSubmittable(valid)).toBe(true);
    expect(isSubmittable({ ...valid, email: "rotta" })).toBe(false);
  });
});

describe("buildMailtoUrl", () => {
  it("include destinatario, oggetto e corpo", () => {
    const url = buildMailtoUrl("info@denkilab.com", valid);

    expect(url.startsWith("mailto:info@denkilab.com?")).toBe(true);
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("subject")).toBe("Nuova app Flutter");
    expect(params.get("body")).toContain(valid.message);
  });

  it("firma il corpo con nome ed email del mittente", () => {
    const params = new URLSearchParams(
      buildMailtoUrl("info@denkilab.com", valid).split("?")[1],
    );
    expect(params.get("body")).toContain("Giulia Rossi <giulia@example.com>");
  });

  it("codifica i caratteri speciali senza rompere l'URL", () => {
    const url = buildMailtoUrl("info@denkilab.com", {
      ...valid,
      subject: "Preventivo & tempi?",
      message: "Budget 10.000€ — va bene?",
    });

    expect(url).not.toContain(" ");
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("subject")).toBe("Preventivo & tempi?");
    expect(params.get("message" as never)).toBeNull();
    expect(params.get("body")).toContain("10.000€");
  });
});
