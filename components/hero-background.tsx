/**
 * Frameworks & Drivers — sfondo decorativo della hero.
 *
 * Riscritto per costo di rendering. La versione precedente aveva:
 *
 *  - due `m.div` con `filter: blur(64px)` di 256x256 e 384x384 px animati in
 *    `scale` con `repeat: Infinity`. Animare la scala sotto blur gaussiano
 *    costringe a ri-rasterizzare la convoluzione a ogni frame (~36-48 MB di
 *    superfici GPU), e framer-motion non delega queste keyframe alla Web
 *    Animations API: era un `requestAnimationFrame` sul main thread attivo
 *    per sempre, anche a hero fuori schermo. L'effetto risultante aveva alpha
 *    0.10-0.15 su un'area sfocata: praticamente invisibile.
 *
 *  - `.hero-aurora`, un layer 200%x200% riempito di conic-gradient a 7 stop
 *    in rotazione perpetua, con alpha 0.04-0.08.
 *
 *  - 8 nodi e 6 linee di energia, ciascuno un layer composito animato
 *    all'infinito, per 14 layer complessivi.
 *
 * Al loro posto: gradienti radiali statici (nessuna animazione, nessun blur
 * filter) e due archi elettrici SVG animati in `stroke-dashoffset`, che e' una
 * proprieta' compositabile. L'identita' "Denki" resta, il costo scende.
 *
 * Non e' piu' un Client Component: e' markup puro.
 */
export function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Bagliori statici: stesso effetto dei blob sfocati, senza filter e
          senza animazione. Un radial-gradient e' gia' sfumato per costruzione. */}
      <div className="hero-glow" />

      {/* Griglia elettrica, mascherata al centro. */}
      <div className="absolute inset-0 hero-grid hero-grid-mask" />

      {/* Archi elettrici: path animati in stroke-dashoffset, che il compositor
          gestisce senza ripassare da layout e paint. Sostituiscono 14 layer fra
          nodi pulsanti e linee di energia.

          Due varianti perche' `slice` ritaglia sull'asse lungo: con un viewBox
          4:3 su una hero verticale da mobile si vedeva solo la fascia centrale
          delle x, dove il path e' un segmento orizzontale. Gli spigoli finivano
          fuori schermo e restava una riga dritta. La variante mobile ha un
          viewBox verticale con la spezzata dentro la fascia effettivamente
          visibile; il CSS ne mostra una sola alla volta. */}
      <svg
        className="hero-arcs hero-arcs-desktop"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="arc-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(45 93% 47%)" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(45 93% 47%)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="hsl(45 93% 47%)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          className="hero-arc hero-arc-1"
          d="M -20 90 L 90 90 L 130 50 L 250 50 L 290 96 L 420 96"
          fill="none"
          stroke="url(#arc-glow)"
          strokeWidth="1.2"
        />
        <path
          className="hero-arc hero-arc-2"
          d="M 420 210 L 300 210 L 262 250 L 140 250 L 100 206 L -20 206"
          fill="none"
          stroke="url(#arc-glow)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Variante mobile: viewBox 200x400 (ratio 0.5, vicino a quello di una
          hero da telefono) e percorsi verticali, cosi' `slice` ritaglia poco e
          gli spigoli restano in campo. Il gradiente e' orientato sull'asse Y
          perche' qui il tracciato scorre dall'alto verso il basso. */}
      <svg
        className="hero-arcs hero-arcs-mobile"
        viewBox="0 0 200 400"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="arc-glow-v" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(45 93% 47%)" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(45 93% 47%)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="hsl(45 93% 47%)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          className="hero-arc hero-arc-m1"
          d="M 34 -20 L 34 70 L 68 104 L 68 190 L 30 228 L 30 420"
          fill="none"
          stroke="url(#arc-glow-v)"
          strokeWidth="1.2"
        />
        <path
          className="hero-arc hero-arc-m2"
          d="M 168 420 L 168 320 L 134 286 L 134 196 L 172 158 L 172 -20"
          fill="none"
          stroke="url(#arc-glow-v)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
