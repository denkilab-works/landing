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
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Chi ha chiesto meno movimento vede il contenuto subito, senza
    // transizione e senza observer.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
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
      data-revealed={revealed ? "" : undefined}
      style={{ "--reveal-index": index } as React.CSSProperties}
      className={cn("reveal", className)}
    >
      {children}
    </div>
  );
}
