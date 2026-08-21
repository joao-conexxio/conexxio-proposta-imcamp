import { atendimentos, zap } from '@/content/lp'
import { CtaLink } from '@/components/ui/CtaLink'
import { Reveal } from '@/components/ui/Reveal'
import { IconeSeta, IconeZap } from '@/components/ui/icons'

/**
 * O índice de atendimentos — a mudança mais concreta em relação ao site atual.
 *
 * Lá, especialidades e exames vivem atrás de um widget de abas: para descobrir
 * se a clínica atende cardiologia é preciso clicar. Pior, o ícone que ilustra
 * "Especialidades" é uma ambulância, e a Imcamp não faz emergência.
 *
 * Aqui a lista está aberta, e cada linha É a ação: abre o WhatsApp com a
 * mensagem já escrita dizendo o que a pessoa procura. O caminho entre "preciso
 * de um ortopedista" e a conversa passou de cinco toques para um.
 */
export function Atendimentos() {
  return (
    <section className="section section--papel" id="atendimentos">
      <div className="wrap">
        <Reveal className="section__cab">
          <span className="eyebrow">{atendimentos.eyebrow}</span>
          <h2 className="h2 h2--wide">{atendimentos.h2}</h2>
          <p className="lead">{atendimentos.lead}</p>
        </Reveal>

        <div className="dir">
          {atendimentos.grupos.map((grupo, g) => (
            <Reveal key={grupo.id} delay={g * 120}>
              <div className="dir__cab">
                <h3 className="dir__titulo">{grupo.titulo}</h3>
                <span className="dir__nota">{grupo.nota}</span>
              </div>

              <ul className="dir__lista">
                {grupo.itens.map((item) => (
                  <li key={item}>
                    <CtaLink
                      className="dir__link"
                      href={zap(grupo.modelo(item))}
                      cta={`atendimento-${grupo.id}`}
                      external
                    >
                      {item}
                      <IconeZap className="dir__seta" size={18} />
                    </CtaLink>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="frentes">
          {atendimentos.extras.map((extra, i) => (
            <Reveal className="frente" key={extra.titulo} delay={i * 90}>
              <h3 className="frente__t">{extra.titulo}</h3>
              <p className="frente__p">{extra.texto}</p>
              <CtaLink
                className="frente__c"
                href={zap(extra.mensagem)}
                cta={`frente-${extra.titulo.toLowerCase()}`}
                external
              >
                {extra.cta}
                <IconeSeta size={16} />
              </CtaLink>
            </Reveal>
          ))}
        </div>

        <Reveal className="naoachou">
          <p>{atendimentos.naoAchou.texto}</p>
          <CtaLink
            className="btn btn--claro"
            href={zap(atendimentos.naoAchou.mensagem)}
            cta="nao-achou"
            external
          >
            {atendimentos.naoAchou.cta}
          </CtaLink>
        </Reveal>
      </div>
    </section>
  )
}
