import type { Metadata, Viewport } from 'next'
import { Archivo, Lato } from 'next/font/google'
import { buildJsonLd } from '@/content/schema'
import { site } from '@/content/lp'
import './globals.css'

/**
 * Archivo nos títulos: largura levemente expandida, ar de sinalização pública,
 * legível de longe — importa num público em que muita gente lê sem óculos de
 * perto. Fica em caixa baixa; o site atual grita em maiúsculas e é justamente
 * o que se corrige aqui.
 *
 * Lato no corpo é a família que o site da Imcamp já usa, mantida de propósito:
 * a proposta muda a estrutura, não a voz da marca.
 *
 * As duas chegam auto-hospedadas pelo next/font. Vindas de fonts.googleapis
 * por <link rel="stylesheet"> elas bloqueariam a renderização, e o H1 é o
 * elemento de LCP desta página.
 */
const archivo = Archivo({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--f-archivo',
  display: 'swap',
})
const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--f-lato',
  display: 'swap',
})

/** Pulso do logotipo sobre o azul institucional. Inline: zero requisições. */
const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2300518E'/%3E%3Cpath d='M4 16h5l2-5 3 11 3-14 2.5 8 1.5-3H28' fill='none' stroke='%2347C93D' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: site.title,
  description: site.description,
  // Esta página é uma PROPOSTA, não o site da Imcamp no ar. Ela não pode
  // aparecer em busca nem competir com imcamp.com.br. O robots.txt em
  // public/ diz a mesma coisa; os dois juntos, porque cada um cobre um
  // caminho de descoberta diferente.
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: site.nome,
    url: site.url,
    title: site.title,
    description: site.ogDescription,
  },
  icons: { icon: FAVICON },
}

export const viewport: Viewport = {
  themeColor: '#00518E',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: o script abaixo acrescenta `js` ao <html> antes
    // da hidratação, então o className do cliente diverge do que veio do
    // servidor. É a divergência esperada.
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${lato.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marca o documento como "tem JS" antes da primeira pintura. Todo o
            CSS de reveal está atrás de `.js`, então sem JavaScript a página
            nasce visível em vez de ficar em branco. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
