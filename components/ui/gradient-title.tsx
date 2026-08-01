import { splitHeading } from "@/core/text";

/**
 * Interface Adapters — "Humble Object" attorno a `splitHeading`.
 *
 * Tutta la decisione sta nella funzione pura in core/text.ts, che e' testata;
 * qui resta solo il markup, che non ha rami da sbagliare.
 *
 * Prima viveva in lib/utils.tsx accanto all'helper `cn`: un modulo che
 * mescolava un componente React con un'utility di stringhe, costringendo
 * l'estensione .tsx su un file importato ovunque.
 */
export function GradientTitle({ text }: { readonly text: string }) {
  const { lead, highlight } = splitHeading(text);

  return (
    <>
      {lead && `${lead} `}
      <span className="gradient-text">{highlight}</span>
    </>
  );
}
