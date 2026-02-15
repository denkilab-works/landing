"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { m } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import {
  SiFlutter,
  SiReact,
  SiGodotengine,
  SiAngular,
  SiRust,
  SiPython,
  SiGo,
  SiNodedotjs,
  SiDocker,
  SiKubernetes,
} from "react-icons/si";
import { useTranslations } from "next-intl";
import { HeroBackground } from "@/components/hero-background";

const PARTNERS = ["Braintex"];

const TECH_ICONS = [
  { icon: SiFlutter, color: "#027DFD", label: "Flutter" },
  { icon: SiReact, color: "#61DAFB", label: "React" },
  { icon: SiGodotengine, color: "#478CBF", label: "Godot" },
  { icon: SiAngular, color: "#DD0031", label: "Angular" },
  { icon: SiRust, color: "#DEA584", label: "Rust" },
  { icon: SiPython, color: "#3776AB", label: "Python" },
  { icon: SiGo, color: "#00ADD8", label: "Go" },
  { icon: SiNodedotjs, color: "#5FA04E", label: "Node.js" },
  { icon: SiDocker, color: "#2496ED", label: "Docker" },
  { icon: SiKubernetes, color: "#326CE5", label: "Kubernetes" },
];

export default function Hero() {
  const t = useTranslations();

  return (
    <section className="relative w-full py-24 md:py-32 lg:py-40 overflow-hidden">
      <HeroBackground />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col space-y-6"
          >
            <div className="inline-flex items-center space-x-2 bg-secondary/50 backdrop-blur-sm px-3 py-1 rounded-full w-fit">
              <span className="text-xs font-medium text-primary">
                {t("hero.chip")}
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {t("hero.title")} <span className="gradient-text">{t("hero.digitalProducts")}</span>{" "}
              {t("hero.lightningSpeed")}
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl">
              {t("hero.description")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="group">
                <Link href="#contact">
                  {t("hero.cta")}
                  <HiArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#portfolio">{t("hero.viewOurWork")}</Link>
              </Button>
            </div>
          </m.div>

          {/* Orbiting tech icons */}
          <m.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Pulse rings */}
              <div className="hero-logo-pulse" style={{ animationDelay: "0s" }} />
              <div className="hero-logo-pulse" style={{ animationDelay: "1.5s" }} />

              {/* Orbiting icons */}
              {TECH_ICONS.map((tech, i) => {
                const angle = (360 / TECH_ICONS.length) * i;
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.label}
                    className="orbit-icon"
                    style={{
                      "--orbit-start": `${angle}deg`,
                      "--orbit-radius": "140px",
                      "--orbit-duration": "30s",
                    } as React.CSSProperties}
                    title={tech.label}
                  >
                    <Icon className="size-5" style={{ color: tech.color }} />
                  </div>
                );
              })}

              {/* Central logo */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/20 backdrop-blur-md rounded-full flex items-center justify-center">
                <div className="w-36 h-36 bg-secondary rounded-full flex items-center justify-center gradient-border">
                  <Image
                    src="/denkilab-logo.webp"
                    width={112}
                    height={112}
                    className="size-28"
                    alt="DenkiLab logo"
                    priority
                  />
                </div>
              </div>
            </div>
          </m.div>
        </div>

        {/* Partners */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 pt-10 border-t border-border/50"
        >
          <p className="text-sm text-muted-foreground text-center mb-6">
            {t("partners.title")}
          </p>
          <div className="flex justify-center gap-8 opacity-70">
            {PARTNERS.map((company) => (
              <div key={company} className="text-lg font-heading font-semibold">
                {company}
              </div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
