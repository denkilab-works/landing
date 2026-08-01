"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { key: "services", href: "#services" },
  { key: "about", href: "#about" },
  { key: "portfolio", href: "#portfolio" },
  { key: "contact", href: "#contact" },
] as const;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("navbar");
  const locale = useLocale();

  const closeMenu = () => setIsOpen(false);

  /** Gli href includono il prefisso di locale: senza, ogni click passava da
   *  un redirect del middleware. */
  const hrefFor = (hash: string) => `/${locale}${hash}`;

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
            {NAV_ITEMS.map(({ key, href }) => (
              <Link
                key={key}
                href={hrefFor(href)}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                {t(key)}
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
            {NAV_ITEMS.map(({ key, href }) => (
              <Link
                key={key}
                href={hrefFor(href)}
                className="text-sm font-medium py-2 hover:text-primary transition-colors"
                onClick={closeMenu}
              >
                {t(key)}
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
