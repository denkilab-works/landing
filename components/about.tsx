import { getTranslations } from "next-intl/server";
import { HiBolt } from "react-icons/hi2";

const PARTNERS = ["Braintex"] as const;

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
 * Il nome scritto per esteso: 電気 (denki, elettricita') + Lab. Il testo
 * spiega gia' l'etimologia, qui la si mostra. Il font dei due ideogrammi e'
 * un subset di 1.2 KB servito da /fonts.
 */
export async function About() {
  const [t, tp] = await Promise.all([
    getTranslations("about"),
    getTranslations("partners"),
  ]);

  return (
    <section
      id="about"
      className="w-full py-24 md:py-32 border-y border-border bg-card/40"
    >
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5" aria-hidden="true">
          <p className="hv-kanji" lang="ja">
            電気
          </p>
          <p className="mt-6 flex items-baseline gap-4">
            <span className="display text-4xl md:text-5xl">+ Lab</span>
            <span className="hv-label">{t("kanji")}</span>
          </p>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <h2 className="display hv-head__title">{t("title")}</h2>

          <p className="text-lg leading-relaxed text-muted-foreground max-w-[62ch]">
            {t("description1")}
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground max-w-[62ch]">
            {t("description2")}
          </p>

          <ul className="hv-specs pt-2">
            {BENEFIT_KEYS.map((key) => (
              <li key={key}>
                <HiBolt aria-hidden="true" />
                <span>{t(`benefits.${key}`)}</span>
              </li>
            ))}
          </ul>

          <p className="flex flex-wrap items-baseline gap-x-3 pt-2">
            <span className="hv-label">{tp("title")}</span>
            <span className="font-bold [font-stretch:112%]">{PARTNERS.join(", ")}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
