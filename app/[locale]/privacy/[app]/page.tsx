import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getPolicyByApp, getAllPolicyApps, getPolicyLocales } from "@/lib/policies";
import { HiArrowLeft, HiLanguage } from "react-icons/hi2";
import { locales } from "@/i18n/config";

type PrivacyPageProps = {
  params: Promise<{ app: string; locale: string }>;
};

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { locale, app } = await params;
  const policy = await getPolicyByApp(app, locale);

  if (!policy) {
    return { title: "Privacy Policy Not Found | DenkiLab" };
  }

  return {
    title: policy.title,
    description: policy.description,
  };
}

export async function generateStaticParams() {
  const apps = getAllPolicyApps();

  return apps.flatMap((app) =>
    locales.map((locale) => ({
      app,
      locale,
    }))
  );
}

export default async function PrivacyPolicyPage({ params }: PrivacyPageProps) {
  const { locale, app } = await params;
  const policy = await getPolicyByApp(app, locale);
  const availableLocales = getPolicyLocales(app);

  if (!policy) {
    notFound();
  }

  return (
    <div className="container py-24 md:py-32 max-w-4xl">
      <div className="mb-8">
        <Link
          href={`/${locale}/`}
          className="flex items-center text-muted-foreground hover:text-foreground mb-8"
        >
          <HiArrowLeft className="mr-2 h-4 w-4" />
          Home
        </Link>

        <h1 className="text-3xl md:text-5xl font-bold font-heading tracking-tight mb-4">
          {policy.title}
        </h1>

        <div className="flex flex-wrap items-center text-sm text-muted-foreground mb-8 gap-x-6 gap-y-2">
          <div>
            Last updated: {policy.lastUpdated}
          </div>
          {availableLocales.length > 1 && (
            <div className="flex space-x-2 items-center">
              <HiLanguage className="h-4 w-4 text-muted-foreground" />
              <div className="text-sm text-muted-foreground">
                {availableLocales.map((availLocale, i) => (
                  <span key={availLocale} className="inline-block">
                    {i > 0 && ", "}
                    <Link
                      href={`/${availLocale}/privacy/${app}`}
                      className={`hover:text-primary ${
                        availLocale === locale ? "font-medium" : ""
                      }`}
                    >
                      {availLocale.toUpperCase()}
                    </Link>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <article className="prose prose-invert max-w-none">
        {policy.content}
      </article>
    </div>
  );
}
