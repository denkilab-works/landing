import dynamic from "next/dynamic";
import { getTranslations } from "next-intl/server";
import { HiEnvelope, HiMapPin, HiPaperAirplane } from "react-icons/hi2";
import { ContactForm } from "@/components/contact-form";
import {
  CONTACT_EMAIL,
  OFFICE_COORDINATES,
  TELEGRAM_CONTACTS,
} from "@/core/company";

/**
 * La mappa e' l'elemento piu' pesante della pagina: resta fuori dal bundle
 * iniziale e viene caricata solo quando la sezione arriva in vista.
 */
const WorldMap = dynamic(() => import("./ui/world-map"));

/**
 * Interface Adapters — chiusura della pagina: invito e contatti sulla banda
 * gialla, fra due strisce di pericolo, con il form su una lastra nera.
 *
 * Prima l'invito (CTA) e i contatti erano due sezioni: la banda gialla
 * rimandava a un form piu' in basso, dentro due card nere. Ora chi decide
 * di scrivere lo fa nel punto stesso in cui l'invito glielo chiede.
 */
export async function Contact() {
  const [t, tc, th] = await Promise.all([
    getTranslations("contact"),
    getTranslations("cta"),
    getTranslations("hero"),
  ]);

  return (
    <section id="contact" className="w-full hv-band scroll-mt-16">
      <div className="hv-hazard" aria-hidden="true" />
      <div className="container py-20 md:py-28 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 flex flex-col gap-8">
          <h2 className="display hv-band__title hv-band__title--close">
            {tc("title")}
          </h2>
          <p className="hv-band__desc">{tc("description")}</p>

          <div className="hv-band__contacts">
            <dl className="grid content-start gap-5">
              <div>
                <dt className="hv-label">
                  <HiEnvelope aria-hidden="true" />
                  {t("information.email")}
                </dt>
                <dd>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hv-link hv-link--quiet"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="hv-label">
                  <HiPaperAirplane aria-hidden="true" />
                  {t("information.phone")}
                </dt>
                <dd className="flex flex-wrap gap-x-5">
                  {TELEGRAM_CONTACTS.map(({ handle, url }) => (
                    <a
                      key={handle}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hv-link hv-link--quiet"
                    >
                      {handle}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="hv-label">
                  <HiMapPin aria-hidden="true" />
                  {t("information.office")}
                </dt>
                <dd className="font-bold [font-stretch:112%]">
                  {th("offices")}
                </dd>
              </div>
            </dl>
            <div className="hv-map-ink">
              <WorldMap
                lineColor="#0b0b0a"
                connections={[
                  {
                    start: OFFICE_COORDINATES.nice,
                    end: OFFICE_COORDINATES.milano,
                  },
                ]}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="hv-slab">
            <ContactForm />
          </div>
        </div>
      </div>
      <div className="hv-hazard" aria-hidden="true" />
    </section>
  );
}
