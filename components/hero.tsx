import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { HiArrowRight } from "react-icons/hi2";
import {
  SiAngular,
  SiDocker,
  SiFlutter,
  SiGo,
  SiGodotengine,
  SiKubernetes,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiRust,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { Button } from "@/components/ui/button";
import { HeroBackground } from "@/components/hero-background";

const PARTNERS = ["Braintex"] as const;

const TECH_ICONS: readonly { Icon: IconType; color: string; label: string }[] = [
  { Icon: SiFlutter, color: "#027DFD", label: "Flutter" },
  { Icon: SiReact, color: "#61DAFB", label: "React" },
  { Icon: SiGodotengine, color: "#478CBF", label: "Godot" },
  { Icon: SiAngular, color: "#DD0031", label: "Angular" },
  { Icon: SiRust, color: "#DEA584", label: "Rust" },
  { Icon: SiPython, color: "#3776AB", label: "Python" },
  { Icon: SiGo, color: "#00ADD8", label: "Go" },
  { Icon: SiNodedotjs, color: "#5FA04E", label: "Node.js" },
  { Icon: SiDocker, color: "#2496ED", label: "Docker" },
  { Icon: SiKubernetes, color: "#326CE5", label: "Kubernetes" },
];

/**
 * Interface Adapters — sezione di apertura.
 *
 * Da Client a Server Component. Il testo LCP non aspetta piu' l'idratazione di
 * framer-motion per diventare visibile: prima l'HTML lo spediva a `opacity: 0`
 * e lo rivelava solo dopo il caricamento del JavaScript.
 *
 * Le icone orbitanti non hanno piu' `backdrop-filter`: dieci elementi in
 * rotazione perpetua con backdrop-filter costringevano il compositor a
 * rileggere il framebuffer dieci volte per frame. L'orbita e' ora una sola
 * animazione sul contenitore, con contro-rotazione sulle icone perche'
 * restino dritte.
 */
export default async function Hero() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  return (
    <section className="relative w-full py-24 md:py-32 lg:py-40 overflow-hidden">
      <HeroBackground />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col space-y-6">
            <div className="inline-flex items-center gap-2 bg-secondary/60 px-3 py-1 rounded-full w-fit">
              <span className="text-xs font-medium text-primary">
                {t("hero.chip")}
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {t("hero.title")}{" "}
              <span className="gradient-text">{t("hero.digitalProducts")}</span>{" "}
              {t("hero.lightningSpeed")}
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl">
              {t("hero.description")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="group">
                <Link href={`/${locale}#contact`}>
                  {t("hero.cta")}
                  <HiArrowRight
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={`/${locale}#portfolio`}>
                  {t("hero.viewOurWork")}
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative w-full aspect-square max-w-md mx-auto">
            {/* Un solo anello di pulsazione invece di due, e scala fino a 1.8
                invece di 2.5: il bordo da 1px si sgranava meno. */}
            <div className="hero-logo-pulse" aria-hidden="true" />

            {/* L'intero anello ruota una volta sola; le icone contro-ruotano
                per restare leggibili. Prima erano 10 animazioni indipendenti,
                ciascuna su un elemento con backdrop-filter. */}
            <div className="orbit-ring" aria-hidden="true">
              {TECH_ICONS.map(({ Icon, color, label }, i) => (
                <div
                  key={label}
                  className="orbit-slot"
                  style={
                    {
                      "--slot-angle": `${(360 / TECH_ICONS.length) * i}deg`,
                    } as React.CSSProperties
                  }
                >
                  <div className="orbit-icon">
                    <Icon className="size-5" style={{ color }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/20 rounded-full flex items-center justify-center">
              <div className="w-36 h-36 bg-secondary rounded-full flex items-center justify-center gradient-border">
                <Image
                  src="/denkilab-logo.webp"
                  width={112}
                  height={112}
                  className="size-28"
                  alt="DenkiLab"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-border/50">
          <p className="text-sm text-muted-foreground text-center mb-6">
            {t("partners.title")}
          </p>
          <ul className="flex justify-center gap-8 opacity-70">
            {PARTNERS.map((company) => (
              <li key={company} className="text-lg font-heading font-semibold">
                {company}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
