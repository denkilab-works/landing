import { describe, expect, it } from "vitest";
import { curvedPath } from "./geo";

describe("curvedPath", () => {
  it("produce una quadratica dal punto iniziale a quello finale", () => {
    expect(curvedPath({ x: 59, y: 54.6 }, { x: 68, y: 42.4 }, 10))
      .toBe("M 59 54.6 Q 63.5 32.4 68 42.4");
  });

  it("colloca il vertice a meta' strada sull'asse orizzontale", () => {
    const path = curvedPath({ x: 0, y: 50 }, { x: 100, y: 50 }, 20);
    expect(path).toContain("Q 50 30");
  });

  it("solleva l'arco a partire dal punto piu' alto dei due", () => {
    // Math.min sulla y: in SVG l'origine e' in alto, quindi il punto "piu'
    // alto" e' quello con y minore.
    const path = curvedPath({ x: 0, y: 90 }, { x: 10, y: 30 }, 5);
    expect(path).toContain("Q 5 25");
  });

  it("gestisce un sollevamento nullo restituendo una curva piatta", () => {
    const path = curvedPath({ x: 0, y: 40 }, { x: 10, y: 40 }, 0);
    expect(path).toBe("M 0 40 Q 5 40 10 40");
  });

  it("e' simmetrico rispetto all'ordine dei punti sull'asse verticale", () => {
    const a = curvedPath({ x: 0, y: 20 }, { x: 10, y: 60 }, 10);
    const b = curvedPath({ x: 10, y: 60 }, { x: 0, y: 20 }, 10);
    // Stesso vertice: cambia solo il verso del tracciato.
    expect(a).toContain("Q 5 10");
    expect(b).toContain("Q 5 10");
  });
});
