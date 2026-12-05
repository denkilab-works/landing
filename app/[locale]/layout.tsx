import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import "./../globals.css";
import Header from "@/components/header";
import { Footer } from "@/components/footer";
import { LOCALES } from "@/core/content/entities";
import { routing } from "@/i18n/routing";

/**
 * Una sola famiglia variabile per tutto il sito: l'asse `wdth` da' sia la
 * versione espansa dei titoli sia quella normale del testo, con un solo file
 * per subset invece dei quattro di Inter + Poppins.
 */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const SITE_URL = "https://denkilab.com";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/**
 * I metadata erano statici e in inglese per tutte e tre le lingue, e il
 * canonical puntava sempre alla homepage. Ora titolo e descrizione seguono il
 * locale, e gli hreflang puntano alla home di ciascuna lingua.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: "%s | DenkiLab",
    },
    description: t("description"),
    authors: [{ name: "DenkiLab" }],
    creator: "DenkiLab",
    publisher: "DenkiLab",
    formatDetection: { email: false, address: false, telephone: false },
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      type: "website",
      locale,
      url: `${SITE_URL}/${locale}`,
      title: t("title"),
      description: t("description"),
      siteName: "DenkiLab",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/**
 * Frameworks & Drivers — shell dell'applicazione.
 *
 * Il ThemeProvider e' stato rimosso: il sito ha un solo tema, definito in
 * `:root` di globals.css. next-themes aggiungeva uno script di blocco, un
 * Client Component alla radice e la gestione di un tema chiaro che non
 * esisteva in CSS.
 *
 * Anche MotionProvider non serve piu': nessun componente usa framer-motion.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Senza, next-intl legge il locale dagli header e ogni pagina diventa
  // dinamica anche con generateStaticParams.
  setRequestLocale(locale);

  /**
   * Al client vanno solo i namespace che i due Client Component rimasti
   * leggono davvero: Header usa "navbar", ContactForm usa "contact.form".
   * Tutto il resto e' tradotto sul server, quindi spedirlo nel payload
   * significherebbe pagare due volte le stesse stringhe.
   */
  const messages = await getMessages();
  const clientMessages = {
    navbar: messages.navbar,
    contact: { form: (messages.contact as Record<string, unknown>).form },
  };

  return (
    <html lang={locale} className="dark">
      <body
        className={`${archivo.variable} font-sans antialiased`}
      >
        <NextIntlClientProvider messages={clientMessages}>
          <div className="relative min-h-screen bg-background">
            <Header />
            {children}
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
