/**
 * Entities — i dati di contatto dell'azienda.
 *
 * Erano letterali sparsi dentro il JSX di components/contact.tsx: l'indirizzo
 * email, tre handle Telegram e le sedi. Sono dati stabili del dominio, non
 * dettagli di presentazione, e cambiarli non deve richiedere di aprire un
 * componente.
 */

export const CONTACT_EMAIL = "info@denkilab.com";

export type TelegramContact = {
  readonly handle: string;
  readonly url: string;
};

export const TELEGRAM_CONTACTS: readonly TelegramContact[] = [
  { handle: "@handgull", url: "https://t.me/handgull" },
  { handle: "@memory_realloc", url: "https://t.me/memory_realloc" },
  { handle: "@NeaMitika", url: "https://t.me/NeaMitika" },
];

export const OFFICES = ["Nice", "Milano"] as const;

/**
 * Coordinate reali delle sedi, usate dalla mappa nella sezione contatti.
 *
 * Le coordinate precedenti (lat 2, lng 4 per "Nice" e lat 16, lng 20 per
 * "Milano") non corrispondevano alle citta': cadevano nel Golfo di Guinea e
 * nel Sahara. Erano state falsificate per compensare un disallineamento fra
 * la proiezione dell'overlay SVG e quella della mappa sottostante.
 */
export const OFFICE_COORDINATES = {
  nice: { lat: 43.7102, lng: 7.262, label: "Nice" },
  milano: { lat: 45.4642, lng: 9.19, label: "Milano" },
} as const;
