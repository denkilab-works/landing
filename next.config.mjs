import path from 'node:path'
import { fileURLToPath } from 'node:url'
import createMDX from '@next/mdx'
import createNextIntlPlugin from 'next-intl/plugin';

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  images: {
    unoptimized: true,
  },
  /**
   * La radice da cui parte il file-tracing.
   *
   * Senza questa riga Next la deduce, e la deduzione qui sbagliava: trovando
   * un package-lock.json anche in ~/ sceglieva /home/handgull come root e lo
   * annunciava con un warning a ogni build. Il punto e' che i percorsi di
   * `outputFileTracingIncludes` qui sotto sono relativi ALLA ROOT, non a
   * questo file: risolti da ~/ puntavano a ~/posts e ~/projects, che non
   * esistono, e l'inclusione non copiava nulla — lo stesso identico sintomo
   * che quella opzione era stata aggiunta per curare.
   *
   * Ancorarla alla cartella del progetto rende la build indipendente da cosa
   * si trova nelle directory superiori, che su una macchina di CI non sono
   * le stesse di qui.
   */
  outputFileTracingRoot: path.dirname(fileURLToPath(import.meta.url)),
  /**
   * I contenuti MDX vengono letti da `fs` a runtime con percorsi costruiti a
   * partire da `process.cwd()`. Non essendoci nessun `import` statico che li
   * referenzi, il file-tracing di Next non li vedeva e non li copiava nel
   * bundle delle funzioni serverless: in locale funzionava comunque (i file
   * sono sul disco), in produzione su Netlify `readdirSync` falliva e ogni
   * collezione risultava vuota — "No posts published yet" e portfolio deserto.
   */
  outputFileTracingIncludes: {
    '/**': ['./posts/**/*', './projects/**/*', './policies/**/*'],
  },
}

const withMDX = createMDX({
  extension: /\.mdx?$/,
})

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(withMDX(nextConfig));
