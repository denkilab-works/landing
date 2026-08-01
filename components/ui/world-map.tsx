import { curvedPath, type Point } from "@/core/geo";
import mapMeta from "@/core/offices-map.json";

export type Connection = {
  readonly start: { readonly lat: number; readonly lng: number; readonly label: string };
  readonly end: { readonly lat: number; readonly lng: number; readonly label: string };
};

type WorldMapProps = {
  readonly connections: readonly Connection[];
  readonly lineColor?: string;
};

/**
 * Frameworks & Drivers — mappa punteggiata delle sedi con arco animato.
 *
 * Riscritto rispetto alla versione precedente, che aveva tre problemi:
 *
 * 1. Istanziava DottedMap e chiamava getSVG() nel corpo del componente,
 *    quindi a ogni render, generando ~277 KB di SVG (~454 KB nel data-URI) e
 *    trascinando la libreria nel bundle client. Ora l'immagine e' un asset
 *    statico prodotto da scripts/generate-map.mjs: 11 KB gzippati e cacheable.
 *
 * 2. Proiettava i punti con una formula equirettangolare mondiale su un
 *    viewBox 800x400 hardcoded, mentre l'immagine sotto e' in proiezione
 *    Mercator ritagliata su Francia e Italia con viewBox 114x100. Le due non
 *    coincidevano, e le coordinate delle sedi erano state falsificate per
 *    compensare. Ora overlay e mappa condividono lo stesso spazio di
 *    coordinate, calcolato a build time.
 *
 * 3. Usava useTheme() per scegliere fra tema chiaro e scuro, ma il sito ha un
 *    solo tema.
 *
 * E' un Server Component: nessun JavaScript spedito al client.
 */
export default function WorldMap({
  connections,
  lineColor = "#e7b008",
}: WorldMapProps) {
  const { width, height, offices } = mapMeta;

  // Le coordinate proiettate sono precalcolate accanto all'immagine.
  const pins: Record<string, Point> = offices;
  const pointFor = (label: string): Point | undefined =>
    pins[label.toLowerCase()];

  return (
    <div className="relative w-full overflow-hidden rounded-lg bg-secondary/30">
      <img
        src="/offices-map.svg"
        alt=""
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="w-full h-auto pointer-events-none select-none opacity-80"
      />

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="office-link" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={lineColor} stopOpacity="0" />
            <stop offset="50%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {connections.map((connection) => {
          const start = pointFor(connection.start.label);
          const end = pointFor(connection.end.label);
          if (!start || !end) return null;

          return (
            <g key={`${connection.start.label}-${connection.end.label}`}>
              <path
                d={curvedPath(start, end, 12)}
                fill="none"
                stroke="url(#office-link)"
                strokeWidth="0.6"
                strokeLinecap="round"
                className="office-link-path"
              />
              {[start, end].map((point, i) => (
                <circle
                  key={i}
                  cx={point.x}
                  cy={point.y}
                  r="0.9"
                  fill={lineColor}
                  className="office-pin"
                />
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
