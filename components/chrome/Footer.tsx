import { footer, site, zap } from '@/content/lp'
import { asset } from '@/lib/asset'
import { CtaLink } from '@/components/ui/CtaLink'
import {
  IconeFace,
  IconeInsta,
  IconeMail,
  IconeRelogio,
  IconeTel,
  IconeZap,
} from '@/components/ui/icons'

/**
 * Rodapé enxuto. O do site atual traz um mapa do site em três níveis, com
 * subitens de subitens — numa página só, isso é ruído.
 *
 * A linha "Proposta de site · Conexxio" é obrigatória e é a ÚNICA menção à
 * Conexxio em toda a página: identifica quem fez, e deixa explícito que esta
 * URL não é o site da Imcamp no ar.
 */
export function Footer() {
  return (
    <footer className="rod">
      <div className="wrap">
        <div className="rod__grade">
          <div>
            <span className="rod__logo">
              <img src={asset('/brand/imcamp.png')} alt={site.nome} width={367} height={87} />
            </span>
            <div className="rod__soc">
              <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram da Imcamp">
                <IconeInsta />
              </a>
              <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook da Imcamp">
                <IconeFace />
              </a>
            </div>
          </div>

          <div>
            <h2 className="rod__t">{footer.contato}</h2>
            <div className="rod__l">
              <a href={site.telefoneHref}>
                <IconeTel />
                {site.telefone}
              </a>
              <CtaLink href={zap('Olá! Vim pelo site da Imcamp.')} cta="rodape" external>
                <IconeZap size={17} />
                WhatsApp
              </CtaLink>
              <a href={`mailto:${site.email}`}>
                <IconeMail />
                {site.email}
              </a>
              <span>
                <IconeRelogio />
                {site.horarioCurto}
              </span>
            </div>
          </div>

          <div className="rod__parc">
            <h2 className="rod__t">{footer.parceiros.titulo}</h2>
            <p>{footer.parceiros.texto}</p>
            <CtaLink
              className="btn btn--linha btn--bloco"
              href={zap(footer.parceiros.mensagem)}
              cta="parceiro"
              external
            >
              {footer.parceiros.cta}
            </CtaLink>
          </div>
        </div>

        <div className="rod__fim">
          <span>{footer.legal}</span>
          <span className="rod__prop">{footer.proposta}</span>
        </div>
      </div>
    </footer>
  )
}
