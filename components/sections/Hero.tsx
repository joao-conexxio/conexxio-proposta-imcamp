import { hero, site } from '@/content/lp'
import { Carteirinha } from '@/components/ui/Carteirinha'
import { CtaLink } from '@/components/ui/CtaLink'
import { RichText } from '@/components/ui/RichText'
import { IconeSeta, IconeZap, Pulso } from '@/components/ui/icons'

/**
 * A tese da página, em uma frase: dá para consultar um especialista sem ter
 * plano de saúde. O site atual gasta o hero num carrossel de três slides sobre
 * foto; aqui há uma afirmação, um objeto e um botão.
 */
export function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="wrap hero__in">
        <div>
          <span className="eyebrow">{hero.eyebrow}</span>

          <h1 className="hero__h1">
            {hero.h1.map((linha) => (
              <span key={linha}>{linha}</span>
            ))}
          </h1>

          <Pulso className="hero__pulso" anima />

          <p className="hero__lead">
            <RichText text={hero.lead} />
          </p>

          <div className="hero__acoes">
            <CtaLink className="btn btn--zap" href={hero.ctaPrimario.href} cta="hero-whatsapp" external>
              <IconeZap />
              {hero.ctaPrimario.label}
            </CtaLink>
            <a className="btn btn--linha" href={hero.ctaSecundario.href}>
              {hero.ctaSecundario.label}
              <IconeSeta />
            </a>
          </div>

          <p className="hero__rodape">{hero.rodape}</p>
        </div>

        <Carteirinha />
      </div>
      <span className="sr-only">{site.nome}</span>
    </section>
  )
}
