/**
 * Genera l'immagine della mappa punteggiata come asset statico.
 *
 * Prima `components/ui/world-map.tsx` istanziava DottedMap e chiamava
 * getSVG() nel corpo del componente, quindi a ogni render, producendo un SVG
 * di ~277 KB (~454 KB una volta codificato nel data-URI) e trascinando la
 * libreria nel bundle client.
 *
 * La mappa e' un'immagine fissa: si genera una volta sola qui.
 *
 *   node scripts/generate-map.mjs
 */
import fs from "node:fs";
import path from "node:path";
import DottedMapModule from "dotted-map";

// L'entry ESM del pacchetto espone la classe sotto `.default`.
const DottedMap = DottedMapModule.default ?? DottedMapModule;

const COUNTRIES = ["FRA", "ITA"];
const OUTPUT_SVG = "public/offices-map.svg";
const OUTPUT_META = "core/offices-map.json";

const map = new DottedMap({ height: 100, grid: "diagonal", countries: COUNTRIES });

const svg = map.getSVG({
  radius: 0.22,
  color: "#FFFFFF65",
  shape: "circle",
  backgroundColor: "transparent",
});

fs.writeFileSync(OUTPUT_SVG, svg);

// Le coordinate proiettate accompagnano l'immagine: cosi' l'overlay usa lo
// stesso spazio di coordinate della mappa, invece di una proiezione
// equirettangolare inventata su un viewBox 800x400 che non le corrispondeva.
const pin = (lat, lng) => {
  const { x, y } = map.getPin({ lat, lng });
  return { x: Number(x.toFixed(3)), y: Number(y.toFixed(3)) };
};

const meta = {
  width: map.image.width,
  height: map.image.height,
  offices: {
    nice: pin(43.7102, 7.262),
    milano: pin(45.4642, 9.19),
  },
};

fs.writeFileSync(OUTPUT_META, `${JSON.stringify(meta, null, 2)}\n`);

const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
console.log(`${OUTPUT_SVG}  ${kb(Buffer.byteLength(svg))}`);
console.log(`${OUTPUT_META} viewBox ${meta.width}x${meta.height}`);
console.log("pin:", JSON.stringify(meta.offices));
