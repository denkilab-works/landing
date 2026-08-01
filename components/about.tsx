import Image from "next/image";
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
            <div className="relative aspect-square w-full max-w-md mx-auto lg:mx-0 overflow-hidden rounded-lg">
              <Image
                src="/placeholder.svg"
                alt=""
                width={600}
                height={600}
                sizes="(max-width: 1024px) 100vw, 448px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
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
