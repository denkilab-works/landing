/**
 * Entities — regole di presentazione del testo, indipendenti da React.
 */

export type SplitHeading = {
  /** Tutte le parole tranne l'ultima; stringa vuota se il titolo e' una sola parola. */
  readonly lead: string;
  /** L'ultima parola, quella che riceve il gradiente. */
  readonly highlight: string;
};

/**
 * Separa l'ultima parola di un titolo, che viene evidenziata col gradiente.
 *
 * L'implementazione precedente usava `words.pop()` su un titolo vuoto e
 * produceva `undefined`, renderizzando la stringa "undefined" nella pagina.
 */
export function splitHeading(text: string): SplitHeading {
  const words = text.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) return { lead: "", highlight: "" };
  if (words.length === 1) return { lead: "", highlight: words[0] };

  return {
    lead: words.slice(0, -1).join(" "),
    highlight: words[words.length - 1],
  };
}
