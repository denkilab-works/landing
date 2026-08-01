import dynamic from "next/dynamic";
import { getTranslations } from "next-intl/server";
import { HiEnvelope, HiMapPin, HiPhone } from "react-icons/hi2";
import { Card, CardContent } from "@/components/ui/card";
import { GradientTitle } from "@/components/ui/gradient-title";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/contact-form";
import {
  CONTACT_EMAIL,
  OFFICES,
  OFFICE_COORDINATES,
  TELEGRAM_CONTACTS,
} from "@/core/company";

/**
 * La mappa e' l'elemento piu' pesante della pagina: resta fuori dal bundle
 * iniziale e viene caricata solo quando la sezione arriva in vista.
 */
const WorldMap = dynamic(() => import("./ui/world-map"));

/**
 * Interface Adapters — sezione contatti.
 *
 * Da Client a Server Component: l'unica parte che ha davvero bisogno di
 * interattivita' e' il form, isolato in `ContactForm`.
 */
export async function Contact() {
  const t = await getTranslations("contact");

  return (
    <section id="contact" className="py-20 md:py-28 w-full">
      <div className="container px-4 md:px-6">
        <SectionHeading
          title={<GradientTitle text={t("title")} />}
          description={t("description")}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Reveal>
            <Card className="h-full bg-card/50 border-border/50">
              <CardContent className="p-6 space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-heading">
                    {t("information.title")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("information.description")}
                  </p>
                </div>

                <dl className="space-y-4 pt-4">
                  <div className="flex items-start gap-4">
                    <HiEnvelope
                      className="h-6 w-6 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium">{t("information.email")}</dt>
                      <dd className="text-muted-foreground">
                        <a
                          href={`mailto:${CONTACT_EMAIL}`}
                          className="hover:text-primary transition-colors"
                        >
                          {CONTACT_EMAIL}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <HiPhone
                      className="h-6 w-6 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium">{t("information.phone")}</dt>
                      <dd className="text-muted-foreground flex flex-wrap gap-x-2">
                        {TELEGRAM_CONTACTS.map(({ handle, url }) => (
                          <a
                            key={handle}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-primary transition-colors"
                          >
                            {handle}
                          </a>
                        ))}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <HiMapPin
                      className="h-6 w-6 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium">{t("information.office")}</dt>
                      <dd className="text-muted-foreground">
                        {OFFICES.join(" / ")}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="pt-6">
                  <WorldMap
                    connections={[
                      {
                        start: OFFICE_COORDINATES.nice,
                        end: OFFICE_COORDINATES.milano,
                      },
                    ]}
                  />
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal index={1}>
            <Card className="h-full bg-card/50 border-border/50">
              <CardContent className="p-6">
                <ContactForm />
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
