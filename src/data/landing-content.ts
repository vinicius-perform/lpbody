export interface BeforeAfterCase {
  id: string;
  procedureLabel: string;
  description: string;
  /** Caminho opcional para fotografia clínica autorizada no formato 1476x1100 (WebP/AVIF). */
  image?: string;
  imageAlt?: string;
}

export interface VideoStoryItem {
  id: string;
  category: string;
  title: string;
  description: string;
  durationLabel?: string;
  /** Caminho da thumbnail otimizada (9:16). */
  posterImage?: string;
  /** URL do vídeo (.mp4 ou embed) carregado somente após clique da usuária. */
  videoUrl?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const INVESTMENT_OPTIONS = [
  {
    id: "under_8k",
    value: "Menos de R$ 8 mil",
    label: "Menos de R$ 8 mil",
    leadValue: 0,
  },
  {
    id: "8k_to_12k",
    value: "De R$ 8 mil a R$ 12 mil",
    label: "De R$ 8 mil a R$ 12 mil",
    leadValue: 1000,
  },
  {
    id: "above_12k",
    value: "Acima de R$ 12 mil",
    label: "Acima de R$ 12 mil",
    leadValue: 3000,
  },
] as const;

export type InvestmentOptionValue = (typeof INVESTMENT_OPTIONS)[number]["value"];

export function getLeadValueByInvestment(investment: string): number {
  const match = INVESTMENT_OPTIONS.find((opt) => opt.value === investment);
  return match ? match.leadValue : 0;
}

export const SITE_CONFIG = {
  brandName: "Bodyincision",
  programName: "Programa Paciente Modelo",
  domain: "https://bodyincision.com.br",
  // Placeholders editáveis para dados institucionais e legais oficiais
  legal: {
    companyName: "[RAZÃO SOCIAL DA BODYINCISION LTDA]",
    cnpj: "[00.000.000/0001-00]",
    address: "[ENDEREÇO COMPLETO DA UNIDADE — CIDADE/UF]",
    technicalDirector: "[RESPONSÁVEL TÉCNICO / REGISTRO PROFISSIONAL APLICÁVEL]",
    contactEmail: "[contato@bodyincision.com.br]",
    privacyEmail: "[privacidade@bodyincision.com.br]",
  },
} as const;

export const LANDING_CONTENT = {
  hero: {
    badge: "PROGRAMA PACIENTE MODELO",
    headline: "Seu próximo passo para transformar o contorno do seu corpo começa aqui.",
    subheadline:
      "Participe da seleção de pacientes modelo da Bodyincision e tenha acesso à possibilidade de realizar tratamentos estéticos corporais em condições diferenciadas.",
    benefits: [
      {
        id: "conditions",
        text: "Condições especiais para pacientes selecionadas.",
      },
      {
        id: "evaluation",
        text: "Avaliação individualizada.",
      },
      {
        id: "followup",
        text: "Acompanhamento profissional.",
      },
    ],
    // Imagem de estúdio em WebP otimizada localmente para LCP da Hero
    backgroundImage: "/images/hero-editorial.webp",
    backgroundAlt: "Estética corporal Bodyincision em iluminação editorial bordô",
  },
  form: {
    title: "Candidate-se a paciente modelo",
    subtitle: "Preencha seus dados para participar do processo de seleção da Bodyincision.",
    fields: {
      nameLabel: "Nome completo",
      namePlaceholder: "Digite seu nome completo",
      whatsappLabel: "WhatsApp com DDD",
      whatsappPlaceholder: "(00) 00000-0000",
      investmentLabel: "Quanto você está disposta a investir no seu tratamento?",
    },
    consentText:
      "Concordo em receber contato da equipe Bodyincision sobre o processo de seleção e li a",
    privacyLinkText: "Política de Privacidade",
    submitButton: "QUERO SER PACIENTE MODELO",
    submittingButton: "ENVIANDO CANDIDATURA...",
    microcopy:
      "Seus dados serão utilizados para que nossa equipe entre em contato sobre o processo de seleção.",
  },
  marquee: {
    items: [
      "BODYINCISION",
      "ESTÉTICA CORPORAL",
      "PACIENTE MODELO",
      "CUIDADO INDIVIDUALIZADO",
    ],
  },
  results: {
    title: "Resultados reais. Transformações individuais.",
    subtitle:
      "Conheça resultados de tratamentos realizados conforme as características e necessidades de cada paciente.",
    disclaimer:
      "Os resultados são individuais e podem variar de acordo com as características de cada paciente e a indicação do tratamento.",
    cta: "QUERO PARTICIPAR DA SELEÇÃO",
    // Fotografias clínicas autorizadas otimizadas em WebP local (1476x1100 px)
    cases: [
      {
        id: "case-01",
        procedureLabel: "Registro clínico autorizado — Foto 01",
        image: "/images/resultado-01.webp",
        imageAlt:
          "Resultado individual de tratamento corporal — Foto 01 (Antes e Depois)",
        description:
          "Protocolo corporal definido após avaliação presencial individualizada, respeitando proporções e indicação clínica.",
      },
      {
        id: "case-02",
        procedureLabel: "Registro clínico autorizado — Foto 02",
        image: "/images/resultado-02.webp",
        imageAlt:
          "Resultado individual de tratamento corporal — Foto 02 (Antes e Depois)",
        description:
          "Planejamento personalizado voltado à harmonia do contorno corporal conforme perfil e objetivos da paciente.",
      },
      {
        id: "case-03",
        procedureLabel: "Registro clínico autorizado — Foto 03",
        image: "/images/resultado-03.webp",
        imageAlt:
          "Resultado individual de tratamento corporal — Foto 03 (Antes e Depois)",
        description:
          "Acompanhamento completo em todas as etapas do protocolo, conduzido conforme critérios técnicos e de segurança.",
      },
      {
        id: "case-04",
        procedureLabel: "Registro clínico autorizado — Foto 04",
        image: "/images/resultado-04.webp",
        imageAlt:
          "Resultado individual de tratamento corporal — Foto 04 (Antes e Depois)",
        description:
          "Conduta individualizada com registro fotográfico padronizado em ambiente clínico mediante autorização formal.",
      },
    ] as BeforeAfterCase[],
  },
  aboutProgram: {
    title: "Uma oportunidade de cuidar de você em condições diferenciadas.",
    paragraphs: [
      "O programa de paciente modelo da Bodyincision foi desenvolvido para selecionar pacientes interessadas em realizar tratamentos estéticos corporais, considerando suas necessidades, expectativas e características individuais.",
      "As candidatas passam por um processo de seleção e avaliação para identificação das possibilidades de tratamento e das condições disponíveis.",
    ],
    highlights: [
      "Seleção individualizada.",
      "Condições comerciais diferenciadas.",
      "Indicação conforme avaliação profissional.",
      "Orientações sobre todas as etapas do tratamento.",
    ],
    cta: "QUERO ME CANDIDATAR",
    image: "/images/program-suite.webp",
    imageAlt: "Ambiente privativo de avaliação da Bodyincision",
  },
  howItWorks: {
    title: "Como se tornar uma paciente modelo?",
    steps: [
      {
        number: "01",
        title: "Cadastro",
        description:
          "Preencha o formulário com seus dados e sua disponibilidade de investimento.",
      },
      {
        number: "02",
        title: "Contato da equipe",
        description:
          "Nossa equipe entrará em contato para conhecer suas expectativas e apresentar as informações do programa.",
      },
      {
        number: "03",
        title: "Avaliação",
        description:
          "Será realizada uma avaliação para identificar a indicação e a elegibilidade para o tratamento.",
      },
      {
        number: "04",
        title: "Seleção",
        description:
          "Caso seja elegível, você receberá as orientações e condições disponíveis para participar do programa.",
      },
    ],
  },
  experiences: {
    title: "Histórias reais de quem decidiu investir em si mesma.",
    subtitle:
      "Conheça experiências de pacientes e acompanhe diferentes etapas dos tratamentos.",
    cta: "QUERO SER PACIENTE MODELO",
    // Preencher posterImage e videoUrl com os arquivos oficiais autorizados.
    // Os vídeos só são carregados após interação da usuária (sem autoplay com áudio).
    videos: [
      {
        id: "story-01",
        category: "Depoimento de paciente",
        title: "Decisão e primeira avaliação",
        description:
          "Espaço reservado para relato autorizado sobre a etapa inicial de atendimento e alinhamento de expectativas.",
      },
      {
        id: "story-02",
        category: "Bastidores do atendimento",
        title: "Jornada e acompanhamento",
        description:
          "Espaço reservado para vídeo institucional sobre a organização dos atendimentos e orientações da equipe.",
      },
      {
        id: "story-03",
        category: "Relato de recuperação",
        title: "Experiência pós-tratamento",
        description:
          "Espaço reservado para registro autorizado sobre cuidados, evolução e acompanhamento.",
      },
    ] as VideoStoryItem[],
  },
  whyBodyincision: {
    title: "Conheça a Bodyincision",
    paragraphs: [
      "A Bodyincision acredita que cada transformação começa com uma decisão consciente. Por isso, nosso programa de paciente modelo busca conectar expectativas individuais a possibilidades de tratamentos estéticos corporais, respeitando as características e necessidades de cada paciente.",
      "Nossa proposta é oferecer uma experiência organizada, transparente e individualizada, desde o primeiro contato até as orientações sobre o tratamento.",
    ],
    differentials: [
      {
        title: "Atendimento individualizado.",
        description:
          "Escuta dedicada às expectativas e ao perfil único de cada candidata desde a primeira conversa.",
      },
      {
        title: "Planejamento do tratamento.",
        description:
          "Definição criteriosa das possibilidades disponíveis mediante avaliação presencial e indicação técnica.",
      },
      {
        title: "Transparência em cada etapa.",
        description:
          "Informações claras sobre elegibilidade, protocolo indicado, cuidados e condições comerciais.",
      },
      {
        title: "Experiência centrada na paciente.",
        description:
          "Acolhimento institucional, discrição e acompanhamento organizado em todas as fases do programa.",
      },
    ],
    image: "/images/clinic-environment.webp",
    imageAlt: "Espaço institucional da Bodyincision",
  },
  faq: {
    title: "Tudo o que você precisa saber antes de se candidatar.",
    items: [
      {
        id: "faq-1",
        question: "O que significa ser paciente modelo?",
        answer:
          "No programa da Bodyincision, a paciente modelo é uma candidata selecionada que passa por avaliação individualizada e, caso seja considerada elegível, pode ter acesso à realização de tratamentos estéticos corporais em condições diferenciadas apresentadas pela nossa equipe.",
      },
      {
        id: "faq-2",
        question: "Quem pode participar do programa?",
        answer:
          "Mulheres interessadas em tratamentos estéticos corporais que preencham o formulário de candidatura e estejam disponíveis para passar pelo contato inicial e pela etapa de avaliação presencial. A elegibilidade é analisada caso a caso.",
      },
      {
        id: "faq-3",
        question: "Ser paciente modelo significa que o tratamento é gratuito?",
        answer:
          "Não necessariamente. O programa oferece a possibilidade de acesso a condições comerciais diferenciadas em relação aos formatos convencionais, mas os valores e termos específicos dependem do tratamento indicado e são informados diretamente pela equipe da Bodyincision.",
      },
      {
        id: "faq-4",
        question: "Quais tratamentos estão disponíveis?",
        answer:
          "As opções disponíveis no programa envolvem tratamentos estéticos corporais alinhados às demandas atuais da Bodyincision. A indicação exata depende das características individuais de cada paciente e é definida somente após avaliação.",
      },
      {
        id: "faq-5",
        question: "Como funciona o processo de seleção?",
        answer:
          "O processo ocorre em quatro etapas: envio do cadastro pelo formulário desta página, contato inicial da equipe para alinhamento de expectativas, realização da avaliação de elegibilidade e, para as candidatas selecionadas, apresentação das orientações e condições disponíveis.",
      },
      {
        id: "faq-6",
        question: "Todas as candidatas são selecionadas?",
        answer:
          "Não. A participação depende de critérios de elegibilidade, indicação técnica identificada na avaliação, alinhamento de perfil com os protocolos do programa e disponibilidade de agenda.",
      },
      {
        id: "faq-7",
        question: "Quais são as condições de pagamento?",
        answer:
          "As condições comerciais e possibilidades de pagamento variam de acordo com o protocolo indicado após a avaliação e são detalhadas exclusivamente pela equipe da Bodyincision durante o atendimento.",
      },
      {
        id: "faq-8",
        question: "Preciso passar por uma avaliação?",
        answer:
          "Sim. A avaliação é uma etapa indispensável para verificar sua saúde, suas expectativas, a indicação adequada do tratamento e o enquadramento nos critérios do programa.",
      },
      {
        id: "faq-9",
        question: "Existe algum critério de elegibilidade?",
        answer:
          "Sim. Os critérios envolvem aspectos clínicos, indicação específica para o tratamento avaliado, disponibilidade para comparecimento às etapas previstas e alinhamento com as diretrizes do programa, que serão esclarecidas no contato da equipe.",
      },
      {
        id: "faq-10",
        question: "É obrigatório autorizar a divulgação de imagens?",
        answer:
          "Todas as regras referentes a registros fotográficos ou eventuais autorizações de uso de imagem são tratadas de maneira transparente e formalizadas previamente em termo próprio, respeitando a legislação vigente e as orientações apresentadas pela equipe antes de qualquer confirmação.",
      },
      {
        id: "faq-11",
        question: "Como faço para participar?",
        answer:
          "Basta preencher o formulário nesta página com seu nome completo, WhatsApp com DDD e faixa de investimento prevista. Nossa equipe entrará em contato pelo WhatsApp informado para conduzir as próximas etapas.",
      },
    ] as FaqItem[],
  },
  finalCta: {
    title: "Sua transformação pode começar com uma decisão.",
    text: "Candidate-se ao programa paciente modelo da Bodyincision e conheça as possibilidades disponíveis para o seu perfil.",
    button: "QUERO SER PACIENTE MODELO",
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} Bodyincision. Todos os direitos reservados.`,
    legalDisclaimer:
      "As informações apresentadas têm caráter exclusivamente informativo e institucional. A participação no programa paciente modelo está sujeita à análise de perfil, avaliação presencial, critérios de elegibilidade e indicação técnica individual. Os resultados podem variar conforme as características biológicas e a resposta de cada paciente.",
  },
  thankYou: {
    title: "Recebemos sua candidatura!",
    text: "Nossa equipe entrará em contato pelo WhatsApp informado para apresentar as próximas etapas do processo de seleção da Bodyincision.",
    secondaryNote:
      "Mantenha seu WhatsApp acessível para receber a mensagem da nossa equipe de atendimento.",
    backButton: "Voltar para a página inicial",
  },
} as const;
