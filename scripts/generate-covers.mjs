/**
 * Genera le cover dei progetti come SVG statici.
 *
 * I sei file in projects/ puntavano tutti a `/placeholder.svg`: un rettangolo
 * #EAEAEA con l'icona generica, chiarissimo su un sito a tema scuro e uguale
 * per ogni progetto. Finche' non ci sono screenshot reali delle app, una cover
 * generata e' preferibile: e' coerente col tema, distingue i progetti e non
 * finge di essere una fotografia.
 *
 *   node scripts/generate-covers.mjs
 */
import fs from "node:fs";

const AMBER = "#e7b008";
const BG = "#101014";
const GRID = "rgba(231,176,8,0.07)";

/**
 * Un progetto: iniziali e angolo della traccia, per distinguerli a colpo d'occhio.
 *
 * ZYME non e' piu' qui: ha una cover reale in public/zyme-cover.png. Lasciarcelo
 * significherebbe rigenerare il segnaposto a ogni build e — dato che il
 * frontmatter punta all'immagine vera — tenere in giro un file morto.
 */
const PROJECTS = [];

const W = 600;
const H = 400;

/** Spezzata a gomiti di 45 gradi: il linguaggio del circuito stampato. */
function trace(seed) {
  const y = seed === 0 ? 300 : 120;
  const dir = seed === 0 ? -1 : 1;
  return `M -20 ${y} L 150 ${y} L ${150 + 60 * dir + 60} ${y + 60 * dir} L 420 ${y + 60 * dir} L 480 ${y} L ${W + 20} ${y}`;
}

function cover({ label, seed }) {
  const cx = W / 2;
  const cy = H / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
  <defs>
    <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="${GRID}" stroke-width="1"/>
    </pattern>
    <radialGradient id="glow" cx="50%" cy="45%" r="60%">
      <stop offset="0%" stop-color="${AMBER}" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="${AMBER}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tr" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${AMBER}" stop-opacity="0"/>
      <stop offset="45%" stop-color="${AMBER}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${AMBER}" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <path d="${trace(seed)}" fill="none" stroke="url(#tr)" stroke-width="1.5"/>

  <circle cx="${cx}" cy="${cy}" r="58" fill="none" stroke="${AMBER}" stroke-opacity="0.30" stroke-width="1"/>
  <circle cx="${cx}" cy="${cy}" r="42" fill="#16161c" stroke="${AMBER}" stroke-opacity="0.45" stroke-width="1"/>
  <text x="${cx}" y="${cy}" fill="${AMBER}" font-family="system-ui, sans-serif" font-size="15"
        font-weight="700" letter-spacing="1.5" text-anchor="middle" dominant-baseline="central">${label}</text>
</svg>
`;
}

for (const project of PROJECTS) {
  const path = `public/covers/${project.slug}.svg`;
  fs.mkdirSync("public/covers", { recursive: true });
  fs.writeFileSync(path, cover(project));
  console.log(`${path}  ${(fs.statSync(path).size / 1024).toFixed(1)} kB`);
}
