import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  readonly title: ReactNode;
  readonly description: string;
};

/**
 * Interface Adapters — intestazione centrata di una sezione della home.
 *
 * Lo stesso blocco (m.div animato + h2 + p) era ripetuto identico in services,
 * about, portfolio, blog-preview, testimonials e contact. Duplicazione vera:
 * cambia per una sola ragione, l'aspetto delle intestazioni di sezione.
 */
export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center text-center mb-12 md:mb-16">
      <Reveal className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold font-heading tracking-tight">
          {title}
        </h2>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          {description}
        </p>
      </Reveal>
    </div>
  );
}
