import { Analytics } from '@/components/chrome/Analytics'
import { Footer } from '@/components/chrome/Footer'
import { Header } from '@/components/chrome/Header'
import { Atendimentos } from '@/components/sections/Atendimentos'
import { ComoFunciona } from '@/components/sections/ComoFunciona'
import { CtaFinal } from '@/components/sections/CtaFinal'
import { Depoimentos } from '@/components/sections/Depoimentos'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { Provas } from '@/components/sections/Provas'
import { Sobre } from '@/components/sections/Sobre'

/**
 * A ordem segue a do site atual — hero, serviços, sobre, números, depoimentos,
 * contato — porque a estrutura dele está certa. O que muda é o que cada seção
 * entrega.
 *
 * Duas trocas de posição, e cada uma tem motivo:
 *
 * - Os números subiram para logo abaixo do hero. Eles respondem "posso confiar
 *   nisso?", que é a pergunta imediatamente seguinte à promessa, e não a
 *   pergunta que aparece cinco rolagens depois.
 * - "Como funciona" é seção nova, entre o índice e o Sobre. O site atual nunca
 *   explica o que acontece depois de clicar no WhatsApp, e essa é a hesitação
 *   real de quem nunca agendou fora de um plano de saúde.
 */
export default function Page() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Provas />
        <Atendimentos />
        <ComoFunciona />
        <Sobre />
        <Depoimentos />
        <Faq />
        <CtaFinal />
      </main>

      <Footer />
      <Analytics />
    </>
  )
}
