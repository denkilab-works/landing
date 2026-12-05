import { getTranslations } from "next-intl/server";
import {
  ScreenshotGallery,
  type Screenshot,
} from "./screenshot-gallery";

type ScreenshotsProps = {
  readonly items: readonly Screenshot[];
};

/**
 * Interface Adapters — confine fra il markup MDX e il carosello interattivo.
 *
 * Il carosello e' un Client Component e quindi non puo' chiamare
 * `getTranslations`. Questo wrapper resta sul server, risolve le etichette nel
 * locale della pagina e gliele passa gia' tradotte: nessuna stringa inglese
 * cablata dentro un componente che l'utente vede in tre lingue.
 */
async function Screenshots({ items }: ScreenshotsProps) {
  const t = await getTranslations("content");

  return (
    <ScreenshotGallery
      items={items}
      labels={{
        open: t("openScreenshot"),
        close: t("closeScreenshot"),
        previous: t("previousScreenshot"),
        next: t("nextScreenshot"),
        counter: t.raw("screenshotCounter") as string,
      }}
    />
  );
}

/**
 * Componenti disponibili dentro ogni documento MDX.
 *
 * Tenere la mappa qui — e non nella gateway — significa che `mdx-gateway.ts`
 * continua a occuparsi solo di I/O e compilazione, senza sapere quali
 * componenti React esistano.
 */
export const mdxComponents = { Screenshots };
