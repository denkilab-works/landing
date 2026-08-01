/**
 * Entities — geometria pura per la mappa dei contatti.
 *
 * Nessuna dipendenza: matematica testabile con numeri.
 */

export type Point = { readonly x: number; readonly y: number };

/**
 * Traccia un arco fra due punti, sollevato verso l'alto.
 *
 * `lift` e' espresso nelle stesse unita' del viewBox, non in pixel: la mappa
 * di dotted-map usa un viewBox 114x100, quindi un sollevamento di 50 — il
 * valore hardcoded nel codice precedente, pensato per un viewBox 800x400 —
 * spingerebbe l'arco fuori dall'inquadratura.
 */
export function curvedPath(start: Point, end: Point, lift: number): string {
  const midX = (start.x + end.x) / 2;
  const midY = Math.min(start.y, end.y) - lift;
  return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
}
