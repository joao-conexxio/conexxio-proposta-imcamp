import { depoimentos } from '@/content/lp'
import { Reveal } from '@/components/ui/Reveal'

/**
 * Os três depoimentos reais do site atual, transcritos com a pontuação
 * arrumada e nada mais. Sem carrossel: lá eles giram sozinhos e quem lê devagar
 * perde o texto no meio — e boa parte deste público lê devagar.
 */
export function Depoimentos() {
  return (
    <section className="section section--papel" id="depoimentos">
      <div className="wrap">
        <Reveal className="section__cab">
          <span className="eyebrow">{depoimentos.eyebrow}</span>
          <h2 className="h2">{depoimentos.h2}</h2>
        </Reveal>

        <div className="deps">
          {depoimentos.itens.map((dep, i) => (
            <Reveal as="figure" className="dep" key={dep.autor} delay={i * 110}>
              <span className="dep__aspas" aria-hidden>
                &ldquo;
              </span>
              <blockquote className="dep__t">{dep.texto}</blockquote>
              <figcaption className="dep__a">{dep.autor}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
