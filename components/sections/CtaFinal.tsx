import { ctaFinal, site, zap } from '@/content/lp'
import { CtaLink } from '@/components/ui/CtaLink'
import { Reveal } from '@/components/ui/Reveal'
import { IconeRelogio, IconeZap } from '@/components/ui/icons'

/** O pedido, sozinho na tela. Um botão, e o telefone para quem prefere ligar. */
export function CtaFinal() {
  return (
    <section className="section section--azul" id="contato">
      <div className="wrap wrap--narrow fim">
        <Reveal>
          <span className="eyebrow">{ctaFinal.eyebrow}</span>
          <h2 className="h2">{ctaFinal.h2}</h2>
          <p className="lead">{ctaFinal.lead}</p>

          <div className="fim__acoes">
            <CtaLink className="btn btn--zap" href={zap(ctaFinal.cta.mensagem)} cta="cta-final" external>
              <IconeZap />
              {ctaFinal.cta.label}
            </CtaLink>

            <p className="fim__alt">
              Prefere falar por telefone? <a href={site.telefoneHref}>{site.telefone}</a>
            </p>
          </div>

          <p className="fim__hora">
            <IconeRelogio />
            {ctaFinal.horario}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
