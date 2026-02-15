import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import "./../globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { MotionProvider } from "@/components/motion-provider"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { routing } from "@/i18n/routing"
import { notFound } from "next/navigation"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const poppins = Poppins({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "DenkiLab - Software Development, Mobile Apps & Cloud Native Solutions",
    template: "%s | DenkiLab",
  },
  description:
    "From Flutter apps to cloud-native backends, we ship production-ready software fast. Mobile development, web apps, Kubernetes, embedded systems, and indie game dev with Godot.",
  keywords: [
    "software development",
    "Flutter development",
    "React Next.js Angular",
    "mobile app development",
    "cloud native Kubernetes Docker",
    "embedded systems IoT",
    "backend Rust Python Go Node.js",
    "indie game development Godot",
    "UI UX design",
    "AI analytics",
  ],
  authors: [{ name: "DenkiLab" }],
  creator: "DenkiLab",
  publisher: "DenkiLab",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://denkilab.com"),
  alternates: {
    canonical: "/",
    languages: { en: "/en", fr: "/fr", it: "/it" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "fr_FR",
    url: "https://denkilab.com",
    title: "DenkiLab - Ship Software Fast",
    description:
      "Flutter apps, cloud-native backends, embedded systems, and indie games. A small team that delivers production-ready software at lightning speed.",
    siteName: "DenkiLab",
  },
  twitter: {
    card: "summary_large_image",
    title: "DenkiLab - Ship Software Fast",
    description:
      "Flutter apps, cloud-native backends, embedded systems, and indie games. A small team that delivers production-ready software at lightning speed.",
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
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <NextIntlClientProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
            <MotionProvider>
              <div className="relative min-h-screen bg-background">
                <Header />
                {children}
                <Footer />
              </div>
            </MotionProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
