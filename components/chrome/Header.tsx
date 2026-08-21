import { nav, site } from '@/content/lp'
import { asset } from '@/lib/asset'
import { CtaLink } from '@/components/ui/CtaLink'
import { IconeTel, IconeZap } from '@/components/ui/icons'

/**
 * Barra fixa. O site atual empilha duas: uma branca com telefone e WhatsApp,
 * e um menu azul logo abaixo — 130px de altura antes de qualquer conteúdo, no
 * celular onde a tela é toda a moeda que existe. Aqui é uma só, de 72px.
 *
 * Os itens do menu são âncoras internas: esta é uma página, não um site de sete
 * páginas, e a única saída é o WhatsApp.
 */
export function Header() {
  return (
    <header className="cab">
      <div className="wrap cab__in">
        <a className="cab__logo" href="#topo">
          <img src={asset('/brand/imcamp.png')} alt={site.nome} width={367} height={87} />
        </a>

        <nav className="cab__nav" aria-label="Seções da página">
          {nav.itens.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="cab__acoes">
          <a className="cab__tel" href={site.telefoneHref}>
            <IconeTel />
            {site.telefone}
          </a>
          <CtaLink className="cab__zap" href={nav.zap.href} cta="cabecalho" external>
            <IconeZap size={18} />
            {nav.zap.label}
          </CtaLink>
        </div>
      </div>
    </header>
  )
}
