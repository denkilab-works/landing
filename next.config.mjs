import createMDX from '@next/mdx'
import createNextIntlPlugin from 'next-intl/plugin';

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  images: {
    unoptimized: true,
  },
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
