import { provas } from '@/content/lp'
import { Counter } from '@/components/ui/Counter'
import { Reveal } from '@/components/ui/Reveal'

/**
 * Os quatro números que a Imcamp já divulga. No site atual eles vêm dentro de
 * ícones circulares verdes que competem com o próprio número; aqui o número é
 * o elemento, e nada mais.
 *
 * O texto final já vai no HTML — quem chega sem JS, com movimento reduzido ou
 * como rastreador lê o valor certo. A contagem é enfeite por cima.
 */
export function Provas() {
  return (
    <section className="provas" aria-label="A Imcamp em números">
      <div className="wrap">
        <div className="provas__grade">
          {provas.itens.map((item, i) => (
            <Reveal key={item.rotulo} delay={i * 90}>
              <Counter
                className="prova__n"
                count={item.valor}
                decimals={'decimals' in item ? item.decimals : 0}
                group={'group' in item ? item.group : false}
              >
                {item.exibicao}
              </Counter>
              <span className="prova__r">{item.rotulo}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
