import { sobre } from '@/content/lp'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { IconeCheque, IconeX } from '@/components/ui/icons'

/**
 * A negação central da marca, promovida a estrutura.
 *
 * "Não somos plano de saúde, nem cartão desconto" está no site atual — perdido
 * no meio de um parágrafo corrido dentro de um bloco azul chapado. É a coisa
 * que a Imcamp mais precisa dizer, então aqui ela vira duas colunas: o que é,
 * o que não é. O par serve à compreensão, não à decoração.
 */
export function Sobre() {
  const { contraste } = sobre

  return (
    <section className="section section--azul" id="sobre">
      <div className="wrap sobre">
        <Reveal>
          <span className="eyebrow">{sobre.eyebrow}</span>
          <h2 className="h2">{sobre.h2}</h2>
          {sobre.paragrafos.map((p) => (
            <p className="sobre__p" key={p.slice(0, 24)}>
              <RichText text={p} />
            </p>
          ))}
        </Reveal>

        <Reveal className="contraste" delay={120}>
          <div className="col col--eh">
            <h3 className="col__t">{contraste.ehTitulo}</h3>
            <ul>
              {contraste.eh.map((item) => (
                <li key={item}>
                  <IconeCheque className="col__m" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="col">
            <h3 className="col__t">{contraste.naoEhTitulo}</h3>
            <ul>
              {contraste.naoEh.map((item) => (
                <li key={item}>
                  <IconeX className="col__m" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
