import { atendimentos, faq, site } from './lp'

/**
 * JSON-LD do Instituto Imcamp, derivado do mesmo `content/lp.ts` que a página
 * renderiza. Nada aqui é digitado duas vezes: mudar uma pergunta na tela muda
 * a pergunta que o Google recebe.
 *
 * Dois cuidados deliberados:
 *
 * - **Sem `address` de rua.** O site da Imcamp não publica endereço físico —
 *   o rodapé diz apenas "Atendimento Online". Declarar um endereço inventado
 *   no schema seria mentir para o Google e para o Maps, então só a cidade e o
 *   estado entram, que são verificáveis.
 * - **Sem `priceRange` e sem `Offer` com preço.** A Imcamp não publica valores
 *   em lugar nenhum. O catálogo lista o que é atendido, não quanto custa.
 */
export function buildJsonLd() {
  const orgId = `${site.url}#organizacao`
  const servicoId = `${site.url}#servico`

  const endereco = {
    '@type': 'PostalAddress',
    addressLocality: site.cidade,
    addressRegion: site.uf,
    addressCountry: 'BR',
  }

  const atendidos = atendimentos.grupos.flatMap((grupo) =>
    grupo.itens.map((item) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: item, category: grupo.titulo },
    })),
  )

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalOrganization',
        '@id': orgId,
        name: site.nome,
        legalName: site.razaoSocial,
        taxID: site.cnpj,
        url: site.url,
        logo: { '@type': 'ImageObject', url: `${site.url}brand/imcamp.png` },
        description: site.description,
        foundingDate: String(site.fundacao),
        telephone: site.telefoneSchema,
        email: site.email,
        address: endereco,
        sameAs: [site.instagram, site.facebook],
        areaServed: [
          { '@type': 'City', name: site.cidade },
          { '@type': 'AdministrativeArea', name: 'São Paulo' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:00',
            closes: '18:00',
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': servicoId,
        name: 'Agendamento assistencial de consultas e exames',
        serviceType: 'Agendamento assistencial',
        provider: { '@id': orgId },
        areaServed: { '@type': 'City', name: site.cidade },
        description:
          'Agendamento de consultas com especialistas, exames e atendimento odontológico em rede de clínicas e laboratórios particulares parceiros, com valor reduzido. Não é plano de saúde nem cartão de desconto.',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Consultas e exames agendados pela Imcamp',
          itemListElement: atendidos,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${site.url}#pagina`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': orgId },
        about: { '@id': servicoId },
      },
      {
        '@type': 'FAQPage',
        '@id': `${site.url}#duvidas`,
        mainEntity: faq.itens.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.schemaAnswer },
        })),
      },
    ],
  }
}
