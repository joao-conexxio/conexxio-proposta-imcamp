# Brief — Instituto Imcamp (Campinas/SP)

Levantamento feito em 21/08/2026 para a proposta de site.
Fontes: https://imcamp.com.br/ (WebFetch + screenshot full-page 1440/390 +
extração de tokens via getComputedStyle no DOM ao vivo).

## Identificação

| Campo | Valor | Fonte |
|---|---|---|
| Nome fantasia | Instituto Imcamp | header/logo |
| Razão social | COBCAMP - Administração e Marketing EIRELI | rodapé |
| CNPJ | 15.689.120/0000-49 | rodapé |
| Cidade | Campinas – SP | hero, seção Sobre |
| Fundação | 2009 | seção Sobre ("criado na cidade de Campinas – SP em 2009") |

## O que é

Clínica popular / **agendamento assistencial**. Faz a ponte entre o paciente e
uma rede de consultórios, clínicas e laboratórios particulares parceiros, com
valor reduzido.

Texto literal da seção Sobre (referência, NÃO copiar):
> "O Instituto Imcamp foi criado na cidade de Campinas – SP em 2009, por ver a
> necessidade da população, em ter acesso a uma saúde digna e de qualidade,
> disponibilizando especialidades médicas, odontologia e exames dos mais
> variados. Não somos um plano de saúde, nem cartão desconto. O Instituto
> Imcamp faz agendamento assistencial garantindo o direito à saúde a pessoas
> que não podem pagar plano de saúde ou muito menos uma consulta com valor
> particular."

**Negação central da marca:** não é plano de saúde e não é cartão de desconto.
Isso precisa aparecer explícito — é a principal confusão do público.

## Serviços

**Especialidades** (12 citadas): clínico geral, cardiologista, ortopedista,
urologista, ginecologista, psiquiatra, geriatra, dermatologista,
endocrinologista, neurologista, gastroenterologista, proctologista.
A página diz "e mais", então a lista não é exaustiva.

**Exames** (citados): ecocardiograma, hemograma completo, tomografia,
ressonância magnética, ultrassonografia, raio-x, colonoscopia, endoscopia,
urinálise (exame de urina), mamografia, citologia oncótica (Papanicolau).

**Outros:** odontologia · telemedicina (atendimento por WhatsApp) ·
pacotes especiais "Saúde da Mulher" (página no menu; a URL
/pacotes-especiais-saude-da-mulher/ devolveu 404 no levantamento — o conteúdo
do pacote não foi apurado) · carteirinha gratuita · programa "Seja um parceiro"
para clínicas e profissionais.

## Números divulgados (seção "Por que escolher a Imcamp?")

- 4.9 — "melhor avaliação do mercado"
- 500 profissionais parceiros
- 5000 pacientes satisfeitos
- 600 clínicas e laboratórios
- "Quase 10 anos no mercado" (texto de apoio do título)

> Nota: o site é de 2019 e o rodapé marca © 2021. "Quase 10 anos" está
> desatualizado — pela fundação em 2009 já são ~17 anos. Na proposta o número
> foi recalculado a partir do ano de fundação, que é o dado verificável.

## Contato

- Telefone: (19) 2121-1220 — `tel:01921211220`
- WhatsApp: +55 19 2121-1220 — `https://api.whatsapp.com/send/?phone=551921211220`
- E-mail: contato@imcamp.com.br
- Instagram: https://www.instagram.com/institutoimcamp/
- Facebook: https://www.facebook.com/institutoimcamp/
- Endereço de rua: **não publicado no site.** O rodapé traz apenas
  "Atendimento Online". Não inventar endereço.
- Horário: segunda a sexta, 08:00–18:00. Sábado e domingo fechado.

## Depoimentos (literais, do carrossel)

- **Sylvia Facciolla** — "muito bom… uso e recomendo! Indiquei até para minha
  prima, que mora em Recife, e ela também está usando e adorando… uma maneira
  de ter bons médicos, a um preço super confortável, e com bastante agilidade!"
- **Zaira Bissolli** — "Excelente todas as vezes que precisei fui muito bem
  atendida."
- **Ana Moreira** — "Oportunidade de exames e consultas rápidas"

## CTAs do site atual

"Faça sua carteirinha gratuitamente" · "Atendimento por WhatsApp" ·
"Conheça nossos serviços" · "Seja um parceiro" · "Ver todas"

## Estrutura das seções (ordem no site atual)

1. Barra de topo (logo + telefone + WhatsApp)
2. Menu azul (Início · Sobre nós · Serviços · Pacotes · Blog · Entre em contato)
3. Hero — carrossel de 3 slides sobre foto de banco de imagens
4. Serviços — widget de abas (Especialidades / Exames) + ícone gigante
5. Sobre nós — bloco azul chapado
6. Por que escolher a Imcamp — 4 métricas
7. Depoimentos — carrossel
8. Rodapé — contato + mapa do site + horário

## Tokens de marca extraídos do DOM

| Token | Valor |
|---|---|
| Azul institucional | `rgb(0, 81, 142)` → **#00518E** (fundo de menu, botões, seção Sobre) |
| Verde de ação | `rgb(71, 201, 61)` → **#47C93D** (botão WhatsApp, ícones de métrica) |
| Tinta de texto | `rgb(34, 18, 35)` → #221223 · cinza `rgb(103,103,103)` |
| Azul claro de texto sobre azul | `rgb(196, 223, 248)` → #C4DFF8 |
| Tipografia | **Lato**, sans-serif (única família em uso) |
| Raios | 50% (ícones circulares) e 24px (botões-pílula) |

Logo: `https://imcamp.com.br/wp-content/uploads/2019/02/logotipo-imcamp-campinas.png`
(367×87, PNG com transparência) — baixado para `public/brand/imcamp.png`.
É o **único** asset do prospect reaproveitado.

## Problemas do site atual que a proposta resolve

1. **O visitante não vê o que a clínica atende sem clicar.** As especialidades
   estão atrás de um widget de abas, e o ícone que ilustra "Especialidades" é
   uma **ambulância** — a Imcamp não faz emergência.
2. **Nenhum caminho direto entre "preciso de um cardiologista" e falar com a
   clínica.** O WhatsApp é um botão genérico no topo, sem contexto.
3. **O CTA principal do hero ("Atendimento por WhatsApp") é um link sublinhado
   fino** sobre foto, não um botão.
4. Hero em carrossel automático de 3 slides: quem lê devagar perde a mensagem.
5. Conteúdo datado (© 2021, "quase 10 anos").
6. Rodapé dominado por mapa do site em três níveis.
7. Nenhum FAQ, sendo que a marca precisa explicar o tempo todo que não é plano
   de saúde nem cartão desconto.

## Assumido (sem dado no site — revisar antes de enviar)

- **Não há preços publicados em lugar nenhum do site.** A proposta portanto
  não cita valor nenhum; trata o preço como algo informado por WhatsApp antes
  do agendamento.
- Sem endereço físico publicado, a proposta trata o atendimento como
  remoto/telefônico para agendar, com a consulta acontecendo na rede parceira.
