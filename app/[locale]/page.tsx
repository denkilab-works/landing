import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/about";
import { BlogPreview } from "@/components/blog-preview";
import { Contact } from "@/components/contact";
import { CTA } from "@/components/cta";
import Hero from "@/components/hero";
import { Portfolio } from "@/components/portfolio";
import { Services } from "@/components/services";
import { LOCALES, isLocale, type Locale } from "@/core/content/entities";
import { getLatestPosts } from "@/server/content/queries";

type HomeProps = {
  params: Promise<{ locale: string }>;
};

/**
 * Prerenderizza le tre home localizzate.
 *
 * Senza questo la rotta era l'unica pagina di contenuto renderizzata su
 * richiesta invece che staticamente, pur non avendo nulla di dinamico.
 */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

function toLocale(raw: string): Locale {
  return isLocale(raw) ? raw : "en";
}

/**
 * Frameworks & Drivers — composition root della home.
 *
 * E' il "Main" di questa pagina: raccoglie i dati dagli Use Cases e li passa
 * alle sezioni, che non sanno da dove arrivino.
 *
 * La sezione Testimonials e' sganciata finche' non ci saranno testimonianze
 * reali: le precedenti erano fabbricate e attribuite a un'altra azienda.
 */
export default async function Home({ params }: HomeProps) {
  const { locale: rawLocale } = await params;
  const locale = toLocale(rawLocale);

  // Vedi blog/page.tsx: senza, la home scivola nel rendering dinamico.
  setRequestLocale(locale);

  const posts = await getLatestPosts(locale);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <Services />
      <About />
      <Portfolio locale={locale} />
      <BlogPreview posts={posts} locale={locale} />
      <CTA />
      <Contact />
    </main>
  );
}
