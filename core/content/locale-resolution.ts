/**
 * Use Case — risoluzione del locale.
 *
 * Oggi questa regola e' ripetuta in lib/blog.tsx, lib/portfolio.tsx e
 * lib/policies.ts tramite ricorsione mescolata alle chiamate a `fs`. Le tre
 * copie sono gia' divergenti (policies.ts ha una guardia esplicita che le
 * altre due delegano a un catch), il che e' la prova che il confine mancava.
 *
 * Qui la decisione e' separata dall'I/O: la funzione riceve l'insieme dei
 * locali disponibili e restituisce quale usare. Nessun accesso al disco,
 * quindi testabile con un semplice array.
 */

import { DEFAULT_LOCALE, isLocale, type Locale } from "./entities";

/**
 * Sceglie il locale in cui servire un contenuto.
 *
 * Preferisce il locale richiesto; se il contenuto non esiste in quella lingua
 * ripiega sul locale di default. Restituisce `null` quando il contenuto non
 * esiste in nessuna lingua — il chiamante decide se sia un 404.
 */
export function resolveLocale(
  requested: Locale,
  available: readonly Locale[],
): Locale | null {
  if (available.includes(requested)) return requested;
  if (available.includes(DEFAULT_LOCALE)) return DEFAULT_LOCALE;
  return null;
}

/**
 * Filtra nomi di directory grezzi tenendo solo i locali supportati.
 *
 * Il codice attuale restituisce al chiamante qualunque nome di cartella trovi
 * sotto posts/ o projects/, senza validarlo: una directory spuria (`.DS_Store`,
 * un backup, una lingua rimossa dalla configurazione) finirebbe nello switcher
 * di lingua come link rotto.
 */
export function keepSupportedLocales(names: readonly string[]): Locale[] {
  return names.filter(isLocale);
}
