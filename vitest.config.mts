import { defineConfig } from "vitest/config";

export default defineConfig({
  // I path alias di tsconfig.json ("@/*") sono risolti nativamente da Vite:
  // nessun plugin aggiuntivo da mantenere.
  resolve: { tsconfigPaths: true },
  test: {
    environment: "node",
    include: ["**/*.test.ts"],
    exclude: ["node_modules/**", ".next/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary", "html"],
      /**
       * La coverage si misura sulla logica, non sul JSX.
       *
       * Una soglia globale sarebbe diluita dai componenti di presentazione,
       * che sono "Humble Object": privi di logica, e testarli significherebbe
       * asserire su stringhe di classi Tailwind — test fragili che si rompono
       * a ogni ritocco grafico senza rilevare alcun difetto.
       *
       * Le soglie sono quindi puntate su core/, dove vive ogni decisione che
       * puo' essere sbagliata.
       */
      include: ["core/**/*.ts"],
      exclude: [
        "core/**/*.test.ts",
        // Moduli di soli dati: nessun ramo, nessuna decisione. Testarli
        // significherebbe asserire che una costante e' uguale a se stessa,
        // e il test si romperebbe a ogni aggiornamento del dato senza
        // rilevare alcun difetto.
        "core/company.ts",
      ],
      // Senza questo, un modulo core/ mai importato da un test verrebbe
      // semplicemente ignorato dal report invece di risultare scoperto.
      all: true,
      thresholds: {
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100,
      },
    },
  },
});
