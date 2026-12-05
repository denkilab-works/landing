import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";

/**
 * Le voci del footer: ogni chiave esiste nel namespace "footer.links".
 *
 * Prima una voce poteva portare un campo `label` che scavalcava i18n con una
 * stringa inglese fissa — una scappatoia che nascondeva chiavi mancanti.
 */
const FOOTER_LINK_KEYS = [
  { key: "services", hash: "#services" },
  { key: "about", hash: "#about" },
  { key: "portfolio", path: "/portfolio" },
  { key: "contact", hash: "#contact" },
] as const;

export async function Footer() {
  const [t, locale] = await Promise.all([
    getTranslations("footer"),
    getLocale(),
  ]);

  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="container hv-signature-wrap pt-16 md:pt-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/denkilab-logo.webp"
                width={32}
                height={32}
                className="size-8"
                alt=""
              />
              <span className="display text-lg">DenkiLab</span>
            </div>
            <p className="text-muted-foreground max-w-xs">{t("description")}</p>
          </div>

          <nav className="space-y-4" aria-label={t("links.title")}>
            <h2 className="hv-label">{t("links.title")}</h2>
            <ul className="flex flex-col">
              {FOOTER_LINK_KEYS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={
                      "path" in item
                        ? `/${locale}${item.path}`
                        : `/${locale}${item.hash}`
                    }
                    className="hv-link hv-link--quiet text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t(`links.${item.key}`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/${locale}/blog`}
                  className="hv-link hv-link--quiet text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("links.blog")}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} DenkiLab. {t("copyright")}
          </p>
        </div>

        <p className="display hv-signature mt-10" aria-hidden="true">
          DenkiLab
        </p>
      </div>
    </footer>
  );
}
