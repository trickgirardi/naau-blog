/**
 * Páginas institucionais (Sobre, Contato, Privacidade) e navegação.
 * Textos PROVISÓRIOS: revisar antes de divulgar. A política de privacidade em especial
 * deve passar por revisão jurídica e ser completada com a identificação do responsável.
 */

export type StaticPage = {
  slug: string
  title: string
  description: string
  /** Markdown; a página sem hero usa o "# Título" como h1. */
  markdown: string
  /** Página com o formulário de contato no lugar do corpo. */
  contactForm?: boolean
}

export const pages: StaticPage[] = [
  {
    slug: 'sobre',
    title: 'Sobre o Naau',
    description: 'O Naau é um blog em português sobre vencer vícios digitais e recuperar a atenção.',
    markdown: `# Sobre o Naau

O Naau é um blog em português sobre como usar a tecnologia sem ser usado por ela.

Aqui você encontra guias práticos para reduzir o uso compulsivo do celular e das redes, trocar hábitos que viciam por alternativas melhores e ajustar o dispositivo para ele trabalhar a seu favor, com menos atrito no que ajuda e mais atrito no que vicia.

## O que você vai encontrar

- Passo a passo que dá para aplicar no mesmo dia.
- Explicações diretas, sem jargão desnecessário.
- Fontes citadas quando um texto se apoia em dados ou estudos.

## Fale com a gente

Dúvida, sugestão de tema ou correção? Use a página de [contato](/contato).
`,
  },
  {
    slug: 'contato',
    title: 'Contato',
    description: 'Fale com o Naau: dúvidas, sugestões de tema e correções.',
    markdown: '',
    contactForm: true,
  },
  {
    slug: 'privacidade',
    title: 'Política de privacidade',
    description: 'Como o Naau trata dados pessoais, conforme a LGPD.',
    markdown: `# Política de privacidade

Atualizada em 17 de dezembro de 2026.

Esta política explica quais dados pessoais o Naau coleta, por quê, por quanto tempo os guarda e quais são os seus direitos, conforme a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).

## Quem é o responsável

O responsável pelo tratamento dos dados é o Naau. Para qualquer assunto sobre esta política ou sobre os seus dados, use a página de [contato](/contato).

## Quais dados coletamos

**Formulário de contato.** Se você escrever pelo formulário, recebemos o seu nome, o seu e-mail e a mensagem. Usamos esses dados apenas para responder você. A base legal é o seu consentimento ao enviar o formulário.

**Dados técnicos de acesso.** Como todo site, os servidores e provedores de hospedagem e rede registram dados técnicos de acesso, como endereço IP, data e hora e página acessada. Eles servem para segurança, estabilidade e prevenção de abuso.

**Preferência de tema.** O site guarda no seu navegador (armazenamento local) a escolha entre tema claro e escuro. Esse dado fica só no seu aparelho e não é enviado a nós.

## O que não fazemos

Atualmente o Naau não usa cookies de publicidade nem ferramentas de análise de audiência, não vende dados e não os compartilha para fins de marketing. Se isso mudar, esta política será atualizada antes.

## Por quanto tempo guardamos

As mensagens do formulário de contato são guardadas pelo tempo necessário para responder e, depois disso, por até 12 meses, quando são apagadas. Os dados técnicos de acesso seguem os prazos dos provedores de hospedagem.

## Com quem compartilhamos

Os dados ficam em provedores de infraestrutura que hospedam o site e o banco de dados. Eles tratam os dados apenas para nos prestar o serviço. Não compartilhamos dados com terceiros para outros fins, exceto por obrigação legal.

## Seus direitos

Pela LGPD, você pode pedir a confirmação de que tratamos seus dados, o acesso a eles, a correção, a anonimização ou a exclusão, a portabilidade e a revogação do consentimento. Basta usar a página de [contato](/contato). Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).

## Mudanças nesta política

Quando esta política mudar, a data no topo será atualizada.
`,
  },
]

export const contactFormDef = {
  title: 'Contato',
  submitButtonLabel: 'Enviar mensagem',
  confirmationMessage: 'Mensagem enviada. Obrigado pelo contato!',
  intro: 'Dúvida, sugestão de tema ou correção? Escreva abaixo.',
  fields: [
    { name: 'nome', blockType: 'text', label: 'Nome', required: true, width: 100 },
    { name: 'email', blockType: 'email', label: 'E-mail', required: true, width: 100 },
    { name: 'mensagem', blockType: 'textarea', label: 'Mensagem', required: true, width: 100 },
  ],
} as const

export const headerLinks = [
  { label: 'Posts', url: '/posts' },
  { label: 'Sobre', url: '/sobre' },
  { label: 'Contato', url: '/contato' },
]

export const footerLinks = [
  { label: 'Sobre', url: '/sobre' },
  { label: 'Contato', url: '/contato' },
  { label: 'Privacidade', url: '/privacidade' },
]
