"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HiXMark, HiChevronLeft, HiChevronRight } from "react-icons/hi2";

export type Screenshot = {
  readonly src: string;
  readonly alt: string;
};

type ScreenshotGalleryProps = {
  readonly items: readonly Screenshot[];
  /** Etichette accessibili, gia' tradotte dal server. */
  readonly labels: {
    readonly open: string;
    readonly close: string;
    readonly previous: string;
    readonly next: string;
    readonly counter: string;
  };
};

/** "{current} / {total}" risolto qui: i Client Component non hanno next-intl. */
function formatCounter(template: string, current: number, total: number) {
  return template
    .replace("{current}", String(current))
    .replace("{total}", String(total));
}

/**
 * Interface Adapters — striscia di screenshot con lightbox a carosello.
 *
 * Gli screenshot di un telefono sono verticali e stretti: in griglia su quattro
 * colonne diventano illeggibili, e impilati in colonna allungano la pagina a
 * dismisura. Restano quindi su una riga sola che scorre in orizzontale, e il
 * dettaglio si legge nel carosello a schermo intero.
 *
 * Il markup e' una lista di bottoni, non di immagini cliccabili: aprire un
 * overlay e' un'azione, e il bottone la rende raggiungibile da tastiera senza
 * dover reinventare focus e Invio con handler manuali.
 */
export function ScreenshotGallery({ items, labels }: ScreenshotGalleryProps) {
  const [openAt, setOpenAt] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = openAt !== null;
  const total = items.length;

  const move = useCallback(
    (delta: number) => {
      // La navigazione e' circolare: dall'ultimo si torna al primo, cosi' le
      // frecce non diventano mai vicoli ciechi.
      setOpenAt((at) => (at === null ? at : (at + delta + total) % total));
    },
    [total],
  );

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenAt(null);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };

    document.addEventListener("keydown", onKeyDown);

    // Il body non deve scorrere sotto l'overlay: senza questo, la rotella
    // muove la pagina dietro al carosello invece di non fare nulla.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, move]);

  function open(index: number, trigger: HTMLButtonElement) {
    openerRef.current = trigger;
    setOpenAt(index);
  }

  function close() {
    setOpenAt(null);
    // Chi naviga da tastiera torna sulla miniatura da cui e' partito, invece
    // di ritrovarsi all'inizio del documento.
    openerRef.current?.focus();
  }

  // Indice e immagine viaggiano insieme: cosi' il narrowing di `openAt` regge
  // fin dentro la didascalia, dove serve il contatore.
  const current = openAt === null ? null : { index: openAt, item: items[openAt] };

  return (
    <>
      <ul className="screenshot-strip">
        {items.map((item, index) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={(event) => open(index, event.currentTarget)}
              aria-label={`${labels.open}: ${item.alt}`}
              className="screenshot-thumb"
            >
              {/* `next/image` non aggiungerebbe nulla: `images.unoptimized` e'
                  attivo, e gli AVIF sono gia' generati alla misura giusta. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.alt} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.item.alt}
          className="screenshot-lightbox"
          onClick={close}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label={labels.close}
            className="screenshot-close"
          >
            <HiXMark aria-hidden="true" />
          </button>

          {total > 1 && (
            <button
              type="button"
              // Lo sfondo chiude al click: le frecce vivono dentro di esso e
              // devono fermare la propagazione, o navigare chiuderebbe tutto.
              onClick={(event) => {
                event.stopPropagation();
                move(-1);
              }}
              aria-label={labels.previous}
              className="screenshot-arrow screenshot-arrow-prev"
            >
              <HiChevronLeft aria-hidden="true" />
            </button>
          )}

          <figure
            className="screenshot-stage"
            onClick={(event) => event.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.item.src} alt={current.item.alt} />
            <figcaption>
              <span>{current.item.alt}</span>
              {total > 1 && (
                <span className="screenshot-counter">
                  {formatCounter(labels.counter, current.index + 1, total)}
                </span>
              )}
            </figcaption>
          </figure>

          {total > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                move(1);
              }}
              aria-label={labels.next}
              className="screenshot-arrow screenshot-arrow-next"
            >
              <HiChevronRight aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
