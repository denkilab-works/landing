import { getTranslations } from "next-intl/server";
import { FaQuoteLeft } from "react-icons/fa";
import { Card, CardContent } from "@/components/ui/card";
import { GradientTitle } from "@/components/ui/gradient-title";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Interface Adapters — testimonianze dei clienti.
 *
 * Le testimonianze arrivano dai file di traduzione (namespace
 * "testimonials.entries"), non da un array hardcoded nel componente.
 *
 * La sezione e' attualmente sganciata dalla home: le quattro testimonianze
 * precedenti erano fabbricate — attribuite a persone con nome, ruolo e
 * azienda, elogiavano "ByteForge" invece di DenkiLab e rivendicavano
 * risultati specifici mai avvenuti. Vanno sostituite con testimonianze reali
 * e autorizzate prima di rimettere la sezione in pagina: basta popolare
 * `testimonials.entries` nei tre file di i18n e rimontare il componente in
 * app/[locale]/page.tsx.
 */
type Testimonial = {
  readonly quote: string;
  readonly author: string;
  readonly role: string;
};

export async function Testimonials() {
  const t = await getTranslations("testimonials");

  const entries = t.raw("entries") as Testimonial[] | undefined;
  if (!entries || entries.length === 0) return null;

  return (
    <section id="testimonials" className="py-20 md:py-28 w-full">
      <div className="container px-4 md:px-6">
        <SectionHeading
          title={<GradientTitle text={t("title")} />}
          description={t("description")}
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {entries.map((entry, index) => (
            <li key={`${entry.author}-${index}`}>
              <Reveal index={index} className="h-full">
                <Card className="h-full bg-card/50 border-border/50">
                  <CardContent className="p-6">
                    <FaQuoteLeft
                      className="h-8 w-8 text-primary mb-4 opacity-70"
                      aria-hidden="true"
                    />
                    <blockquote className="text-lg mb-6 italic">
                      {entry.quote}
                    </blockquote>
                    <footer>
                      <p className="font-medium">{entry.author}</p>
                      <p className="text-sm text-muted-foreground">
                        {entry.role}
                      </p>
                    </footer>
                  </CardContent>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
