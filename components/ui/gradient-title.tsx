import { splitHeading } from "@/core/text";

/**
 * Interface Adapters — "Humble Object" attorno a `splitHeading`.
 *
 * Tutta la decisione sta nella funzione pura in core/text.ts, che e' testata;
 * qui resta solo il markup. L'ultima parola prende il giallo pieno del
 * marchio: niente testo sfumato.
 */
export function GradientTitle({ text }: { readonly text: string }) {
  const { lead, highlight } = splitHeading(text);

  return (
    <>
      {lead && `${lead} `}
      <span className="text-primary">{highlight}</span>
    </>
  );
}
