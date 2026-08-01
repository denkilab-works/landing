"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { Button } from "@/components/ui/button";

/**
 * `path` sono rotte vere, `hash` ancore nella home.
 *
 * Portfolio era un'ancora pur avendo dei contenuti propri: da ogni pagina
 * interna il link riportava alla home invece che ai progetti.
 */
const NAV_ITEMS = [
  { key: "services", hash: "#services" },
  { key: "about", hash: "#about" },
  { key: "portfolio", path: "/portfolio" },
  { key: "contact", hash: "#contact" },
] as const;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("navbar");
  const locale = useLocale();

  const closeMenu = () => setIsOpen(false);

  /** Gli href includono il prefisso di locale: senza, ogni click passava da
   *  un redirect del middleware. */
  const hrefFor = (hash: string) => `/${locale}${hash}`;

  const navHref = (item: (typeof NAV_ITEMS)[number]) =>
    "path" in item ? `/${locale}${item.path}` : hrefFor(item.hash);

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2"
            onClick={closeMenu}
          >
            <Image
              src="/denkilab-logo.webp"
              width={32}
              height={32}
              className="size-8"
              alt=""
              priority
            />
            <span className="font-heading font-bold text-xl">DenkiLab</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={navHref(item)}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                {t(item.key)}
              </Link>
            ))}
            <Link
              href={`/${locale}/blog`}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t("blog")}
            </Link>
            <Button asChild>
              <Link href={hrefFor("#contact")}>{t("cta")}</Link>
            </Button>
          </nav>

          <div className="flex md:hidden">
            <Button
              onClick={() => setIsOpen((open) => !open)}
              variant="ghost"
              size="icon"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={t(isOpen ? "closeMenu" : "openMenu")}
            >
              {isOpen ? (
                <HiXMark className="h-6 w-6" aria-hidden="true" />
              ) : (
                <HiBars3 className="h-6 w-6" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Il menu mobile si apre con una transizione CSS su grid-template-rows:
          niente framer-motion, e nessun layout thrashing su height:auto. */}
      <div
        id="mobile-menu"
        data-open={isOpen ? "" : undefined}
        className="mobile-menu md:hidden bg-background/95 backdrop-blur-md"
      >
        <div className="overflow-hidden">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={navHref(item)}
                className="text-sm font-medium py-2 hover:text-primary transition-colors"
                onClick={closeMenu}
              >
                {t(item.key)}
              </Link>
            ))}
            <Link
              href={`/${locale}/blog`}
              className="text-sm font-medium py-2 hover:text-primary transition-colors"
              onClick={closeMenu}
            >
              {t("blog")}
            </Link>
            <Button asChild className="mt-2">
              <Link href={hrefFor("#contact")} onClick={closeMenu}>
                {t("cta")}
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
