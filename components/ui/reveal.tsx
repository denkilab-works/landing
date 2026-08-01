"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  readonly children: React.ReactNode;
  /** Posizione nella griglia: pilota lo sfasamento a cascata via CSS. */
  readonly index?: number;
  readonly className?: string;
};

/**
 * Interface Adapters — rivela il contenuto al primo ingresso nel viewport.
 *
 * Sostituisce il pattern `useRef + useInView + m.div` ripetuto in sei
 * componenti, ognuno dei quali importava framer-motion solo per un fade-in.
 *
 * L'animazione e' CSS puro su `opacity` e `transform`, le due sole proprieta'
 * che il compositor gestisce senza ripassare da layout e paint. Lo sfasamento
 * a cascata passa dalla variabile `--reveal-index` invece che da un delay
 * calcolato in JavaScript.
 *
 * L'observer si disconnette al primo scatto: nessun listener resta attivo
 * dopo la rivelazione.
 */
export function Reveal({ children, index = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Chi ha chiesto meno movimento, e chi ha un browser senza
    // IntersectionObserver, vede il contenuto subito: non lo nascondiamo
    // nemmeno, cosi' non serve nulla per rivelarlo.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    // Se il contenuto e' gia' nel viewport al momento dell'idratazione,
    // nasconderlo per poi rivelarlo produrrebbe un lampeggio: lo lasciamo
    // visibile e non animiamo.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    setPending(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPending(false);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal-pending={pending ? "" : undefined}
      style={{ "--reveal-index": index } as React.CSSProperties}
      className={cn("reveal", className)}
    >
      {children}
    </div>
  );
}
