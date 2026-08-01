import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { BackLink } from "@/components/content/back-link";
import { LocaleSwitcher } from "@/components/content/locale-switcher";
import { LOCALES, isLocale, type Locale } from "@/core/content/entities";
import {
  getAllPolicyIds,
  getPolicy,
  getPolicyLocales,
} from "@/server/content/queries";

type PrivacyPageProps = {
  params: Promise<{ app: string; locale: string }>;
};

function toLocale(raw: string): Locale {
  return isLocale(raw) ? raw : "en";
}

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { locale, app } = await params;
  const policy = await getPolicy(app, toLocale(locale));

  if (!policy) return { title: "Privacy Policy Not Found | DenkiLab" };

  return {
    title: policy.meta.title,
    description: policy.meta.description,
  };
}

export async function generateStaticParams() {
  const ids = await getAllPolicyIds();
  return ids.flatMap((app) => LOCALES.map((locale) => ({ app, locale })));
}

/**
 * Gli URL di questa rotta sono referenziati dalle schede delle app sugli store:
 * la forma `/{locale}/privacy/{app}` non va cambiata.
 */
export default async function PrivacyPolicyPage({ params }: PrivacyPageProps) {
  const { locale: rawLocale, app } = await params;
  const locale = toLocale(rawLocale);

  // Vedi blog/page.tsx: senza, la pagina scivola nel rendering dinamico.
  setRequestLocale(locale);

  const policy = await getPolicy(app, locale);
  if (!policy) notFound();

  const { meta, content } = policy;
  const [availableLocales, t, format] = await Promise.all([
    getPolicyLocales(app),
    getTranslations("content"),
    getFormatter(),
  ]);

  return (
    <div className="container py-24 md:py-32 max-w-4xl">
      <BackLink href={`/${locale}`} label={t("backToHome")} />

      <header className="mb-8">
        <h1 className="text-3xl md:text-5xl font-bold font-heading tracking-tight mb-4">
          {meta.title}
        </h1>

        <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-x-6 gap-y-2">
          <time dateTime={meta.lastUpdated}>
            {t("lastUpdated", {
              date: format.dateTime(new Date(meta.lastUpdated), {
                day: "numeric",
                month: "long",
                year: "numeric",
              }),
            })}
          </time>
          <LocaleSwitcher
            current={locale}
            available={availableLocales}
            hrefFor={(l) => `/${l}/privacy/${app}`}
          />
        </div>
      </header>

      <article className="prose prose-invert max-w-none mdx-content">
        {content}
      </article>
    </div>
  );
}
