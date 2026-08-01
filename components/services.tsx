import { getTranslations } from "next-intl/server";
import {
  HiCodeBracket,
  HiCpuChip,
  HiCubeTransparent,
  HiDevicePhoneMobile,
  HiGlobeAmericas,
  HiSwatch,
} from "react-icons/hi2";
import { FaChartLine } from "react-icons/fa";
import { SiGodotengine } from "react-icons/si";
import type { IconType } from "react-icons";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GradientTitle } from "@/components/ui/gradient-title";
import { Reveal } from "@/components/ui/reveal";
import { TECH_ICONS } from "@/core/tech-stack";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * L'elenco dei servizi e il loro ordine di presentazione.
 *
 * Ogni voce e' una chiave del namespace i18n "services": titolo e descrizione
 * vivono nei file di traduzione, qui resta solo l'icona associata.
 *
 * Definito a livello di modulo, non nel corpo del componente: prima l'array
 * (con dentro otto elementi React) veniva ricostruito a ogni render.
 */
const SERVICES: readonly { key: string; Icon: IconType }[] = [
  { key: "mobile", Icon: HiDevicePhoneMobile },
  { key: "web", Icon: HiGlobeAmericas },
  { key: "uiux", Icon: HiSwatch },
  { key: "backend", Icon: HiCodeBracket },
  { key: "cloud", Icon: HiCubeTransparent },
  { key: "embedded", Icon: HiCpuChip },
  { key: "analytics", Icon: FaChartLine },
  { key: "gamedev", Icon: SiGodotengine },
];

/**
 * Interface Adapters — griglia dei servizi.
 *
 * Era un Client Component per il solo fade-in delle card; ora il movimento e'
 * gestito da `Reveal` e questa sezione non spedisce JavaScript al client.
 */
export async function Services() {
  const t = await getTranslations("services");

  return (
    <section id="services" className="py-20 md:py-28 w-full bg-secondary/20">
      <div className="container px-4 md:px-6">
        <SectionHeading
          title={<GradientTitle text={t("title")} />}
          description={t("description")}
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map(({ key, Icon }, index) => (
            <li key={key}>
              <Reveal index={index} className="h-full">
                <Card className="h-full bg-card border-border/60 hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <Icon
                      className="h-10 w-10 text-primary mb-4"
                      aria-hidden="true"
                    />
                    <CardTitle className="text-xl">
                      {t(`${key}.title`)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground text-sm">
                      {t(`${key}.description`)}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Le tecnologie in coda ai servizi: le stesse che orbitano attorno al
            logo nell'hero, qui in una riga sobria che le rende leggibili anche
            a chi non aspetta un giro d'orbita per vederle passare. */}
        <Reveal className="mt-14 md:mt-16">
          <h3 className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-6">
            {t("techTitle")}
          </h3>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:gap-x-8">
            {TECH_ICONS.map(({ Icon, color, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon className="size-5 shrink-0" style={{ color }} aria-hidden="true" />
                <span className="text-xs font-medium">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
