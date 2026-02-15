"use client";

import { useRef } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { m, useInView } from "framer-motion";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";

const projects = [
  {
    slug: "zyme",
    title: "ZYME",
    description:
      "A cross-platform mobile app built with Flutter for seamless everyday use.",
    image: "/placeholder.svg?height=400&width=600",
    tags: ["Flutter", "Dart", "Firebase"],
  },
  {
    slug: "outbin",
    title: "Outbin",
    description:
      "A smart mobile app that simplifies waste sorting and recycling for everyday users.",
    image: "/placeholder.svg?height=400&width=600",
    tags: ["Flutter", "Dart", "Cloud Functions"],
  },
];

export default function Portfolio() {
  const t = useTranslations("portfolio");
  const locale = useLocale();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="portfolio" className="py-20 md:py-28 w-full bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading tracking-tight">
              {t("title")} <span className="gradient-text">Portfolio</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              {t("description")}
            </p>
          </m.div>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <m.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Link href={`/${locale}/portfolio/${project.slug}`} className="block cursor-pointer">
                <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-secondary px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
