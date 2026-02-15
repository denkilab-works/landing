"use client";

import { useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { m, useInView } from "framer-motion";
import {
  HiDevicePhoneMobile,
  HiGlobeAmericas,
  HiSwatch,
  HiCpuChip,
  HiCubeTransparent,
  HiCodeBracket,
} from "react-icons/hi2";
import { FaChartLine } from "react-icons/fa";
import { SiGodotengine } from "react-icons/si";
import { useTranslations } from "next-intl";
import { GradientTitle } from "@/lib/utils";

const ICON_CLASS = "h-10 w-10 text-primary";

export default function Services() {
  const t = useTranslations("services");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const services = [
    { icon: <HiDevicePhoneMobile className={ICON_CLASS} />, key: "mobile" },
    { icon: <HiGlobeAmericas className={ICON_CLASS} />, key: "web" },
    { icon: <HiSwatch className={ICON_CLASS} />, key: "uiux" },
    { icon: <HiCodeBracket className={ICON_CLASS} />, key: "backend" },
    { icon: <HiCubeTransparent className={ICON_CLASS} />, key: "cloud" },
    { icon: <HiCpuChip className={ICON_CLASS} />, key: "embedded" },
    { icon: <FaChartLine className={ICON_CLASS} />, key: "analytics" },
    { icon: <SiGodotengine className={ICON_CLASS} />, key: "gamedev" },
  ];

  return (
    <section id="services" className="py-20 md:py-28 w-full bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading tracking-tight">
              <GradientTitle text={t("title")} />
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              {t("description")}
            </p>
          </m.div>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {services.map((service, index) => (
            <m.div
              key={service.key}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="mb-4">{service.icon}</div>
                  <CardTitle className="text-xl">{t(`${service.key}.title`)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground text-sm">
                    {t(`${service.key}.description`)}
                  </CardDescription>
                </CardContent>
              </Card>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
