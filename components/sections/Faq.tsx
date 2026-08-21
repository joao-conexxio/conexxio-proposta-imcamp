import { faq } from '@/content/lp'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'

/**
 * O site atual não tem FAQ, e precisa de um: a marca gasta a maior parte da
 * sua explicação repetindo que não é plano de saúde e não é cartão de desconto.
 *
 * `<details>` nativo — abre sem JavaScript, é navegável por teclado de graça e
 * o Google lê o conteúdo mesmo fechado. As mesmas perguntas alimentam o
 * FAQPage do JSON-LD, derivado deste objeto, então não existe versão do schema
 * que discorde do que está na tela.
 */
export function Faq() {
  return (
    <section className="section" id="duvidas">
      <div className="wrap">
        <Reveal className="section__cab">
          <span className="eyebrow">{faq.eyebrow}</span>
          <h2 className="h2">{faq.h2}</h2>
        </Reveal>

        <div className="faq">
          {faq.itens.map((item, i) => (
            <Reveal as="details" className="faq__i" key={item.q} delay={i * 60}>
              <summary className="faq__q">
                {item.q}
                <span className="faq__mais" aria-hidden />
              </summary>
              <p className="faq__a">
                <RichText text={item.a} />
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
