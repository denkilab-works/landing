/**
 * Entities — regole di validazione del form di contatto.
 *
 * Funzioni pure: nessun DOM, nessun React, nessuna rete. Sono le regole che
 * dicono quando un messaggio e' spedibile, e sono testabili con oggetti
 * letterali.
 */

export type ContactDraft = {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
};

export type ContactField = keyof ContactDraft;

/** Errori per campo; assente significa campo valido. */
export type ContactErrors = Partial<Record<ContactField, "required" | "invalidEmail">>;

const MIN_MESSAGE_LENGTH = 10;

/**
 * Validazione pragmatica dell'indirizzo email.
 *
 * Non tenta di implementare la RFC 5322: richiede una parte locale, una
 * chiocciola, un dominio e un TLD, che e' quanto serve per intercettare gli
 * errori di battitura senza rifiutare indirizzi legittimi.
 */
export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateContactDraft(draft: ContactDraft): ContactErrors {
  const errors: ContactErrors = {};

  if (draft.name.trim() === "") errors.name = "required";

  if (draft.email.trim() === "") {
    errors.email = "required";
  } else if (!isValidEmail(draft.email)) {
    errors.email = "invalidEmail";
  }

  if (draft.subject.trim() === "") errors.subject = "required";

  if (draft.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = "required";
  }

  return errors;
}

export function isSubmittable(draft: ContactDraft): boolean {
  return Object.keys(validateContactDraft(draft)).length === 0;
}

/**
 * Compone il link mailto usato per recapitare il messaggio.
 *
 * Finche' non esiste un endpoint lato server, il form apre il client di posta
 * dell'utente con i campi precompilati. E' una soluzione onesta: il messaggio
 * parte davvero, e l'utente vede cosa sta inviando. Il comportamento
 * precedente — un `setTimeout` di 1500 ms seguito da "Messaggio inviato!" —
 * dichiarava un invio che non avveniva mai.
 */
export function buildMailtoUrl(to: string, draft: ContactDraft): string {
  const body = `${draft.message}\n\n—\n${draft.name} <${draft.email.trim()}>`;
  const params = new URLSearchParams({
    subject: draft.subject,
    body,
  });
  return `mailto:${to}?${params.toString()}`;
}
