import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * L'elenco dei servizi e il loro ordine di presentazione.
 *
 * Titolo e descrizione vivono nei file di traduzione. `rating` e' la targa
 * dell'interruttore: le tecnologie che la descrizione stessa nomina, quindi
 * nomi propri che non si traducono.
 */
const SERVICES: readonly { key: string; rating: string }[] = [
  { key: "mobile", rating: "Flutter" },
  { key: "web", rating: "React · Next.js · Angular" },
  { key: "uiux", rating: "UI · UX" },
  { key: "backend", rating: "Rust · Python · Go · Node" },
  { key: "cloud", rating: "Docker · Kubernetes" },
  { key: "embedded", rating: "C · IoT" },
  { key: "analytics", rating: "AI · Data" },
  { key: "gamedev", rating: "Godot" },
];

/**
 * Interface Adapters — i servizi come quadro elettrico: un pannello, otto
 * interruttori, ciascuno con leva, spia e targa. Al passaggio del puntatore
 * la leva scatta e la spia si accende. Nessun JavaScript.
 */
export async function Services() {
  const t = await getTranslations("services");

  return (
    <section id="services" className="w-full py-24 md:py-32">
      <div className="container">
        <SectionHeading title={t("title")} description={t("description")} />

        <ul className="hv-panel">
          {SERVICES.map(({ key, rating }) => (
            <li key={key} className="hv-mod">
              <div className="hv-mod__head" aria-hidden="true">
                <span className="hv-mod__toggle">
                  <span className="hv-mod__on">I</span>
                  <span className="hv-mod__slot">
                    <span className="hv-mod__lever" />
                  </span>
                  <span>O</span>
                </span>
                <span className="hv-mod__pilot" />
              </div>
              <h3 className="hv-mod__title">{t(`${key}.title`)}</h3>
              <p className="hv-mod__desc">{t(`${key}.description`)}</p>
              <p className="hv-label hv-mod__rating">{rating}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
