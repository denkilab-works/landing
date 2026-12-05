"use client";

import { useEffect, useRef } from "react";

/** Desktop vero soltanto: niente 3D su touch, schermi stretti o con
 *  movimento ridotto. Li' restano elettrodi e arco SVG disegnati dal server. */
const LIVE_QUERY =
  "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Interface Adapters — monta il canvas della scena 3D e carica lo shader
 * solo quando serve, dopo che la pagina ha finito il lavoro importante.
 *
 * shortcut: la media query si valuta una volta al mount; ridimensionare da
 * desktop a mobile lascia l'arco acceso fino al prossimo caricamento.
 */
export function PlasmaArc() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !window.matchMedia(LIVE_QUERY).matches) return;

    let stop: (() => void) | undefined;
    let cancelled = false;
    const boot = () =>
      import("./plasma-three").then(({ startPlasma }) => {
        if (!cancelled) stop = startPlasma(canvas);
      });

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(boot, { timeout: 1200 })
      : window.setTimeout(boot, 300);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      stop?.();
    };
  }, []);

  return <canvas ref={ref} className="hv-scene" aria-hidden="true" />;
}
