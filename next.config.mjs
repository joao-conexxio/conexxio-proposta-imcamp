/**
 * A proposta é publicada como HTML estático no GitHub Pages, que serve o
 * projeto num subdiretório (/conexxio-proposta-imcamp/). É aí que quase todo
 * deploy quebra: sem basePath, todo /_next/... vira 404 e a página chega sem
 * CSS. O padrão em produção já é o subdiretório certo.
 *
 *   npm run build:pages                     → /conexxio-proposta-imcamp + .nojekyll
 *   NEXT_PUBLIC_BASE_PATH= npm run build    → raiz (para servir local)
 */
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === 'production' ? '/conexxio-proposta-imcamp' : '')

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  reactStrictMode: true,
  // `output: 'export'` não tem servidor para otimizar imagens sob demanda.
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}

export default nextConfig
