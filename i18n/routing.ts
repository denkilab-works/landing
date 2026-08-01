import { defineRouting } from "next-intl/routing";
import { DEFAULT_LOCALE, LOCALES } from "@/core/content/entities";

/**
 * Frameworks & Drivers — configurazione di routing di next-intl.
 *
 * I locali non sono ridichiarati qui: derivano dall'Entity layer, cosi'
 * aggiungerne uno resta una modifica in un punto solo.
 */
export const routing = defineRouting({
  locales: [...LOCALES],
  defaultLocale: DEFAULT_LOCALE,
});
