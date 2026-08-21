/**
 * Conteúdo da proposta de site para o Instituto Imcamp.
 *
 * Tudo o que é texto, número ou link mora aqui. Os componentes só sabem
 * desenhar. Os dados vieram de content/brief.md, que registra a fonte de cada
 * um — nada nesta página pode existir sem lastro lá.
 *
 * Regra que se repete na copy inteira: NENHUM preço. O site atual não publica
 * valor em lugar nenhum, então a proposta trata o preço como algo que a pessoa
 * recebe pelo WhatsApp antes de confirmar. Inventar tabela aqui seria pôr a
 * clínica para prometer o que não combinou.
 */

const TEL_DIGITOS = '551921211220'

/** Monta o link do WhatsApp com a mensagem já escrita. */
export function zap(mensagem: string): string {
  return `https://wa.me/${TEL_DIGITOS}?text=${encodeURIComponent(mensagem)}`
}

export const site = {
  nome: 'Instituto Imcamp',
  origin: 'https://joao-conexxio.github.io',
  url: 'https://joao-conexxio.github.io/conexxio-proposta-imcamp/',
  title: 'Instituto Imcamp · Clínica popular em Campinas/SP',
  description:
    'Consultas com especialista, exames e odontologia em Campinas/SP com valor de clínica popular. Carteirinha gratuita, sem mensalidade. Não é plano de saúde.',
  ogDescription:
    'Agendamento assistencial em Campinas/SP: consultas, exames e odontologia numa rede de 600 clínicas e laboratórios parceiros. Carteirinha gratuita.',
  telefone: '(19) 2121-1220',
  telefoneHref: 'tel:+551921211220',
  telefoneSchema: '+55-19-2121-1220',
  email: 'contato@imcamp.com.br',
  instagram: 'https://www.instagram.com/institutoimcamp/',
  facebook: 'https://www.facebook.com/institutoimcamp/',
  cidade: 'Campinas',
  uf: 'SP',
  fundacao: 2009,
  razaoSocial: 'COBCAMP – Administração e Marketing EIRELI',
  cnpj: '15.689.120/0000-49',
  horario: 'Segunda a sexta, das 8h às 18h',
  horarioCurto: 'Seg a sex · 8h às 18h',
} as const

export const nav = {
  itens: [
    { label: 'Especialidades', href: '#atendimentos' },
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Sobre a Imcamp', href: '#sobre' },
    { label: 'Dúvidas', href: '#duvidas' },
  ],
  zap: {
    label: 'WhatsApp',
    href: zap('Olá! Vim pelo site e gostaria de agendar um atendimento.'),
  },
} as const

export const hero = {
  eyebrow: `Campinas/SP · desde ${site.fundacao}`,
  h1: ['Consulta com especialista', 'sem plano de saúde.'],
  lead:
    'O Instituto Imcamp agenda sua consulta, exame ou tratamento odontológico numa rede de **600 clínicas e laboratórios parceiros** em Campinas, com valor de clínica popular. Você recebe o preço antes de confirmar.',
  ctaPrimario: {
    label: 'Agendar pelo WhatsApp',
    href: zap('Olá! Quero agendar um atendimento pelo Instituto Imcamp.'),
  },
  ctaSecundario: { label: 'Ver o que atendemos', href: '#atendimentos' },
  rodape: `${site.horario} · ${site.telefone}`,
  /** Rótulos desenhados dentro da carteirinha em CSS. */
  cartao: {
    selo: 'Carteirinha',
    titular: 'Titular',
    nome: 'Seu nome aqui',
    linhas: [
      { rotulo: 'Mensalidade', valor: 'Não tem' },
      { rotulo: 'Carência', valor: 'Não tem' },
    ],
    rodape: 'Não é plano de saúde · Não é cartão de desconto',
  },
} as const

export const provas = {
  /** `exibicao` é o que vai no HTML estático; `valor` é só o alvo da contagem. */
  itens: [
    { valor: 4.9, exibicao: '4,9', decimals: 1, rotulo: 'Avaliação de quem já usou' },
    { valor: 500, exibicao: '500', sufixo: '', rotulo: 'Profissionais parceiros' },
    { valor: 600, exibicao: '600', rotulo: 'Clínicas e laboratórios' },
    { valor: 5000, exibicao: '5.000', group: true, rotulo: 'Pacientes atendidos' },
  ],
} as const

export const atendimentos = {
  eyebrow: 'O que dá para agendar',
  h2: 'Escolha o que você precisa e fale direto sobre isso.',
  lead:
    'Cada item abre uma conversa no WhatsApp já dizendo o que você procura — sem menu, sem formulário, sem repetir a história do começo.',
  grupos: [
    {
      id: 'especialidades',
      titulo: 'Especialidades médicas',
      nota: 'Consulta com o especialista na rede parceira.',
      itens: [
        'Clínico geral',
        'Cardiologista',
        'Ortopedista',
        'Ginecologista',
        'Urologista',
        'Dermatologista',
        'Endocrinologista',
        'Neurologista',
        'Gastroenterologista',
        'Proctologista',
        'Psiquiatra',
        'Geriatra',
      ],
      modelo: (item: string) =>
        `Olá! Gostaria de agendar uma consulta com ${item.toLowerCase()}.`,
    },
    {
      id: 'exames',
      titulo: 'Exames',
      nota: 'De laboratório e de imagem.',
      itens: [
        'Hemograma completo',
        'Exame de urina',
        'Raio-x',
        'Ultrassonografia',
        'Ecocardiograma',
        'Mamografia',
        'Tomografia',
        'Ressonância magnética',
        'Endoscopia',
        'Colonoscopia',
        'Papanicolau',
      ],
      modelo: (item: string) => `Olá! Gostaria de agendar o exame de ${item.toLowerCase()}.`,
    },
  ],
  /** Frentes que não são lista de itens, e sim serviços inteiros. */
  extras: [
    {
      titulo: 'Odontologia',
      texto: 'Atendimento odontológico na rede parceira, agendado do mesmo jeito.',
      cta: 'Falar sobre odontologia',
      mensagem: 'Olá! Gostaria de saber sobre o atendimento odontológico.',
    },
    {
      titulo: 'Telemedicina',
      texto: 'Atendimento a distância, pelo WhatsApp, sem sair de casa.',
      cta: 'Falar sobre telemedicina',
      mensagem: 'Olá! Gostaria de saber como funciona a telemedicina.',
    },
    {
      titulo: 'Saúde da Mulher',
      texto: 'Pacote que reúne consulta e exames de rotina numa única conversa.',
      cta: 'Falar sobre o pacote',
      mensagem: 'Olá! Gostaria de saber sobre o pacote Saúde da Mulher.',
    },
  ],
  naoAchou: {
    texto: 'Não achou o que procura? A rede é maior do que esta lista.',
    cta: 'Perguntar sobre outro atendimento',
    mensagem: 'Olá! Procuro um atendimento que não vi no site. Podem me ajudar?',
  },
} as const

export const comoFunciona = {
  eyebrow: 'Do primeiro contato à consulta',
  h2: 'Três passos, e nenhum deles custa nada.',
  passos: [
    {
      titulo: 'Você diz o que precisa',
      texto:
        'Manda uma mensagem com a especialidade ou o exame. Se não souber o nome exato, descreve o que está sentindo que a gente ajuda a identificar.',
    },
    {
      titulo: 'A Imcamp procura na rede e informa o valor',
      texto:
        'Buscamos entre os parceiros em Campinas quem atende mais rápido e com o menor valor. **Você recebe o preço e a data antes de confirmar.**',
    },
    {
      titulo: 'Você confirma e comparece',
      texto:
        'Confirmado o agendamento, chegam o endereço, o dia e o horário. A carteirinha sai na hora, gratuita e sem mensalidade.',
    },
  ],
  cta: {
    label: 'Começar agora pelo WhatsApp',
    mensagem: 'Olá! Quero começar um agendamento pelo Instituto Imcamp.',
  },
} as const

export const sobre = {
  eyebrow: 'Sobre a Imcamp',
  h2: 'Uma clínica popular que existe para uma conta fechar.',
  paragrafos: [
    `O Instituto Imcamp nasceu em Campinas em ${site.fundacao}, a partir de uma constatação simples: muita gente não consegue pagar um plano de saúde e também não consegue pagar uma consulta particular. Entre as duas coisas não havia nada.`,
    'A Imcamp é esse meio. Fazemos **agendamento assistencial**: mantemos uma rede de consultórios, clínicas e laboratórios particulares parceiros que atendem quem chega por nós com valor reduzido. Você não compra um plano — você agenda um atendimento.',
  ],
  contraste: {
    ehTitulo: 'O que a Imcamp é',
    eh: [
      'Agendamento assistencial em rede particular parceira',
      'Carteirinha gratuita, sem mensalidade e sem carência',
      'Valor informado antes de você confirmar',
      'Consultas, exames, odontologia e telemedicina',
    ],
    naoEhTitulo: 'O que a Imcamp não é',
    naoEh: [
      'Plano de saúde',
      'Cartão de desconto',
      'Serviço de urgência ou emergência',
      'Contrato com fidelidade ou cobrança mensal',
    ],
  },
} as const

export const depoimentos = {
  eyebrow: 'Quem já agendou',
  h2: 'O que os pacientes contam.',
  itens: [
    {
      texto:
        'Muito bom, uso e recomendo! Indiquei até para minha prima, que mora em Recife, e ela também está usando e adorando. Uma maneira de ter bons médicos, a um preço super confortável e com bastante agilidade.',
      autor: 'Sylvia Facciolla',
    },
    {
      texto: 'Excelente. Todas as vezes que precisei fui muito bem atendida.',
      autor: 'Zaira Bissolli',
    },
    {
      texto: 'Oportunidade de exames e consultas rápidas.',
      autor: 'Ana Moreira',
    },
  ],
} as const

export const faq = {
  eyebrow: 'Dúvidas',
  h2: 'O que perguntam antes de agendar.',
  itens: [
    {
      q: 'A Imcamp é um plano de saúde?',
      a: 'Não. A Imcamp faz **agendamento assistencial**: encaminha você para consultórios, clínicas e laboratórios particulares parceiros que cobram um valor reduzido. Não existe contrato, mensalidade nem cobertura, como num plano.',
      schemaAnswer:
        'Não. A Imcamp faz agendamento assistencial: encaminha o paciente para clínicas e laboratórios particulares parceiros que cobram valor reduzido. Não há contrato, mensalidade nem cobertura como num plano de saúde.',
    },
    {
      q: 'Então é um cartão de desconto?',
      a: 'Também não. Cartão de desconto se compra e se paga todo mês. Aqui a carteirinha é **gratuita** e serve só para identificar você na rede parceira no momento do agendamento.',
      schemaAnswer:
        'Não. A carteirinha da Imcamp é gratuita e serve apenas para identificar o paciente na rede parceira. Não há compra nem pagamento mensal.',
    },
    {
      q: 'Quanto custa uma consulta ou um exame?',
      a: 'Depende da especialidade, do exame e do parceiro que tiver a agenda mais próxima. Por isso o valor é informado no WhatsApp **antes de você confirmar** — você decide com o preço na mão, e não descobre na hora de pagar.',
      schemaAnswer:
        'O valor varia conforme a especialidade, o exame e o parceiro. A Imcamp informa o preço pelo WhatsApp antes da confirmação do agendamento.',
    },
    {
      q: 'Preciso pagar alguma coisa para fazer a carteirinha?',
      a: 'Não. A carteirinha é gratuita, não tem mensalidade, não tem carência e não obriga você a agendar nada.',
      schemaAnswer:
        'Não. A carteirinha da Imcamp é gratuita, sem mensalidade e sem carência.',
    },
    {
      q: 'Onde acontece o atendimento?',
      a: 'Nos consultórios, clínicas e laboratórios parceiros em **Campinas/SP**. O endereço chega junto com a confirmação do dia e do horário.',
      schemaAnswer:
        'Nos consultórios, clínicas e laboratórios parceiros da Imcamp em Campinas/SP. O endereço é informado junto com a confirmação do agendamento.',
    },
    {
      q: 'Como funciona a telemedicina?',
      a: 'O atendimento a distância é feito pelo WhatsApp. Peça no mesmo número para saber quais especialidades estão disponíveis nessa modalidade.',
      schemaAnswer:
        'A telemedicina da Imcamp é feita por WhatsApp. As especialidades disponíveis nessa modalidade são informadas pelo mesmo canal.',
    },
    {
      q: 'Sou profissional ou tenho uma clínica. Como entro na rede?',
      a: `Fale com a gente pelo WhatsApp ou por ${site.email}. Hoje são 500 profissionais e 600 clínicas e laboratórios parceiros.`,
      schemaAnswer: `Profissionais e clínicas interessados em integrar a rede da Imcamp podem entrar em contato pelo WhatsApp ou pelo e-mail ${site.email}.`,
    },
  ],
} as const

export const ctaFinal = {
  eyebrow: 'Comece por aqui',
  h2: 'A carteirinha é gratuita. Pedir não custa nada.',
  lead:
    'Mande uma mensagem dizendo o que você precisa. Você recebe o valor e a data antes de confirmar qualquer coisa.',
  cta: {
    label: 'Fazer minha carteirinha',
    mensagem: 'Olá! Gostaria de fazer minha carteirinha gratuita do Instituto Imcamp.',
  },
  alternativa: `Prefere falar por telefone? ${site.telefone}`,
  horario: site.horario,
} as const

export const footer = {
  contato: 'Contato',
  atendimento: 'Atendimento',
  parceiros: {
    titulo: 'Para clínicas e profissionais',
    texto: 'Quer atender pela rede Imcamp?',
    cta: 'Seja um parceiro',
    mensagem: 'Olá! Tenho interesse em ser parceiro do Instituto Imcamp.',
  },
  legal: `${site.razaoSocial} · CNPJ ${site.cnpj}`,
  /** Marca obrigatória: esta página é uma proposta, não o site no ar. */
  proposta: 'Proposta de site · Conexxio',
} as const
