import { getTranslations } from "next-intl/server";
import { HiBolt } from "react-icons/hi2";
import { GradientTitle } from "@/components/ui/gradient-title";
import { Reveal } from "@/components/ui/reveal";

/** Le chiavi i18n dei punti di forza, nell'ordine di presentazione. */
const BENEFIT_KEYS = [
  "small",
  "fast",
  "quality",
  "communication",
  "delivery",
  "passion",
] as const;

/**
 * Interface Adapters — sezione "chi siamo".
 *
 * Da Client a Server Component: non aveva stato, solo un fade-in.
 */
export async function About() {
  const t = await getTranslations("about");

  return (
    <section id="about" className="py-20 md:py-28 w-full">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            {/* Qui c'era una foto stock placeholder che fingeva di ritrarre il
                team: un rettangolo #EAEAEA con l'icona generica, per giunta
                chiarissimo su un sito a tema scuro. Al suo posto un elemento
                grafico che non finge di essere una fotografia e che riprende
                il linguaggio elettrico del brand: un nucleo pulsante con le
                tre orbite dei tre sviluppatori. */}
            <div
              className="about-emblem relative aspect-square w-full max-w-md mx-auto lg:mx-0"
              aria-hidden="true"
            >
              <div className="about-emblem-grid" />
              <div className="about-emblem-core">
                <HiBolt className="size-16 text-primary" />
              </div>
              <div className="about-emblem-ring about-emblem-ring-1" />
              <div className="about-emblem-ring about-emblem-ring-2" />
              <div className="about-emblem-ring about-emblem-ring-3" />
            </div>
          </Reveal>

          <Reveal index={1} className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold font-heading tracking-tight">
              <GradientTitle text={t("title")} />
            </h2>

            <p className="text-lg text-muted-foreground">{t("description1")}</p>
            <p className="text-lg text-muted-foreground">{t("description2")}</p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              {BENEFIT_KEYS.map((key) => (
                <li key={key} className="flex items-start gap-2">
                  <HiBolt
                    className="h-5 w-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{t(`benefits.${key}`)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
