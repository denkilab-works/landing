/**
 * Interface Adapters — riesporta i locali dall'Entity layer.
 *
 * Prima esistevano due liste indipendenti: qui `['en','it','fr']` e in
 * i18n/routing.ts `['en','fr','it']`. Stesso insieme, ordine diverso, due
 * posti da tenere allineati a mano. Ora la fonte di verita' e' una sola, in
 * core/content/entities.ts, e sia il routing sia il caricamento dei contenuti
 * la derivano da li'.
 */

export {
  DEFAULT_LOCALE as defaultLocale,
  LOCALES as locales,
  isLocale,
  type Locale,
} from "@/core/content/entities";
