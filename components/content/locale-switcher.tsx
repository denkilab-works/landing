import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HiLanguage } from "react-icons/hi2";
import type { Locale } from "@/core/content/entities";

type LocaleSwitcherProps = {
  /** Locale attualmente servito. */
  readonly current: Locale;
  /** Locali in cui questo contenuto esiste davvero. */
  readonly available: readonly Locale[];
  /** Costruisce l'URL dello stesso contenuto in un altro locale. */
  readonly hrefFor: (locale: Locale) => string;
};

/**
 * Interface Adapters — switcher di lingua per una singola pagina di contenuto.
 *
 * Era copiato verbatim in blog/[slug], portfolio/[slug] e privacy/[app]:
 * tre copie che cambiano per la stessa ragione, quindi duplicazione vera.
 * L'unica differenza fra le copie era il segmento di URL, che qui diventa il
 * parametro `hrefFor`.
 */
export async function LocaleSwitcher({
  current,
  available,
  hrefFor,
}: LocaleSwitcherProps) {
  if (available.length <= 1) return null;

  const t = await getTranslations("content");

  return (
    <div className="flex items-center gap-2">
      <HiLanguage className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">{t("availableLanguages")}</span>
      <ul className="flex items-center gap-2">
        {available.map((locale) => (
          <li key={locale}>
            <Link
              href={hrefFor(locale)}
              hrefLang={locale}
              aria-current={locale === current ? "true" : undefined}
              className={
                locale === current
                  ? "font-semibold text-foreground"
                  : "hover:text-primary transition-colors"
              }
            >
              {locale.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
