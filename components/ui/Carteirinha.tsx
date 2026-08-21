'use client'

import { hero, site } from '@/content/lp'
import { asset } from '@/lib/asset'
import { useTilt } from '@/hooks/useTilt'

/**
 * A carteirinha, desenhada em CSS.
 *
 * É o elemento-assinatura da página. O site atual abre com uma foto de banco
 * de imagens de duas mãos sobre uma mesa; o que a pessoa de fato ganha ao
 * chegar na Imcamp é este cartão, e ele carrega sozinho as três informações
 * que mais destravam a decisão: é grátis, não tem mensalidade, não é plano.
 *
 * `aria-hidden`: tudo que o cartão diz já está no texto do hero e nas seções
 * seguintes. Para quem usa leitor de tela ele é ilustração, e lê-lo campo a
 * campo só atrapalharia.
 */
export function Carteirinha() {
  const ref = useTilt<HTMLDivElement>(6)
  const { cartao } = hero

  return (
    <div className="cart__palco">
      <div className="cart" ref={ref} aria-hidden>
        <div className="cart__topo">
          {/* Único asset do prospect reaproveitado: o logotipo. */}
          <img className="cart__logo" src={asset('/brand/imcamp.png')} alt="" width={367} height={87} />
          <span className="cart__selo">{cartao.selo}</span>
        </div>

        <div className="cart__meio">
          <span className="cart__rot">{cartao.titular}</span>
          <p className="cart__nome">{cartao.nome}</p>

          <div className="cart__linhas">
            {cartao.linhas.map((l) => (
              <div key={l.rotulo}>
                <span className="cart__rot">{l.rotulo}</span>
                <p className="cart__val">{l.valor}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="cart__pe">
          {cartao.rodape}
          <br />
          {site.cidade}/{site.uf}
        </p>
      </div>
    </div>
  )
}
