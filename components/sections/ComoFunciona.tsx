import { comoFunciona, zap } from '@/content/lp'
import { CtaLink } from '@/components/ui/CtaLink'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { IconeZap } from '@/components/ui/icons'

/**
 * Aqui a numeração é legítima: é uma sequência de verdade, e a ordem carrega
 * informação para quem nunca agendou por fora de um plano de saúde. Os números
 * saem de `counter-increment` no CSS — a marcação não repete o que a ordem da
 * lista já diz.
 */
export function ComoFunciona() {
  return (
    <section className="section" id="como-funciona">
      <div className="wrap">
        <Reveal className="section__cab">
          <span className="eyebrow">{comoFunciona.eyebrow}</span>
          <h2 className="h2 h2--wide">{comoFunciona.h2}</h2>
        </Reveal>

        <ol className="passos">
          {comoFunciona.passos.map((passo, i) => (
            <Reveal as="li" className="passo" key={passo.titulo} delay={i * 120}>
              <h3 className="passo__t">{passo.titulo}</h3>
              <p className="passo__p">
                <RichText text={passo.texto} />
              </p>
            </Reveal>
          ))}
        </ol>

        <div className="passos__pe">
          <CtaLink
            className="btn btn--zap"
            href={zap(comoFunciona.cta.mensagem)}
            cta="como-funciona"
            external
          >
            <IconeZap />
            {comoFunciona.cta.label}
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
