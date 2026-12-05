import type { ReactNode } from "react";

type SectionHeadingProps = {
  readonly title: ReactNode;
  readonly description: string;
};

/**
 * Interface Adapters — intestazione di una sezione della home: titolo
 * espanso a sinistra, descrizione a destra, filetto sotto.
 */
export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <header className="hv-head mb-10 md:mb-14">
      <h2 className="display hv-head__title">{title}</h2>
      <p className="hv-head__desc">{description}</p>
    </header>
  );
}
