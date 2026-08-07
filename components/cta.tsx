import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { HiArrowRight } from "react-icons/hi2";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

/**
 * Interface Adapters — banner di invito all'azione.
 *
 * Da Client a Server Component. Gli href includono il prefisso di locale:
 * prima erano `/#contact`, che su una configurazione con prefisso sempre
 * presente costringeva ogni click a passare da un redirect del middleware.
 */
export async function CTA() {
  const [t, locale] = await Promise.all([getTranslations("cta"), getLocale()]);

  return (
    <section className="py-20 w-full bg-secondary/20">
      <div className="container px-4 md:px-6">
        <Reveal>
          {/* `bg-gradient-to-r from-primary/20 to-accent/20` non era un
              gradiente: --primary e --accent valgono entrambi 45 93% 47%, e
              interpolare fra due tinte identiche da' una tinta unita. Il
              pannello sembrava un rettangolo ambra opaco. Ora la luce arriva
              da un angolo e si spegne attraversando il blocco, con la trama a
              griglia del brand sotto. */}
          <div className="cta-panel relative overflow-hidden rounded-lg p-8 md:p-12">
            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold font-heading tracking-tight max-w-3xl">
                {t("title")}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                {t("description")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="group">
                  <Link href={`/${locale}#contact`}>
                    {t("cta")}
                    <HiArrowRight
                      className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href={`/${locale}#services`}>{t("explore")}</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
