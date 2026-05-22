export interface Differential {
  title: string;
  description: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}

export interface ExpertPhoto {
  url: string;
  caption: string;
}

export interface SocialProof {
  url: string;
  title: string;
  category?: string;
}

export interface ExpertData {
  name: string;
  title: string;
  tagline: string;
  slogan: string;
  city: string;
  whatsappUrl: string;
  instagramUrl: string;
  instagramHandles: string[];
  heroImage: string;
  quemSouImage: string;
  expertPhotos: ExpertPhoto[];
  socialProofImages: SocialProof[];
  differentials: Differential[];
  steps: Step[];
}

export const EXPERT_DATA: ExpertData = {
  name: "Dr. Clóvis Torquato",
  title: "Cirurgião-Dentista • Projetos de Sorriso",
  tagline: "Projeto de sorriso para a vida toda",
  slogan: "Diagnóstico certo, execução precisa, resultado duradouro.",
  city: "Colombo/PR",
  whatsappUrl: "https://api.whatsapp.com/send/?phone=554188289992&text=Ol%C3%A1%20Dr.%20Cl%C3%B3vis,%20gostaria%20de%2520agendar%20minha%20primeira%20consulta.&type=phone_number&app_absent=0&utm_source=ig",
  instagramUrl: "https://www.instagram.com/drclovistorquato?igsh=MXdkYzB0Z3JtNnp1bA%3D%3D",
  instagramHandles: ["@drclovistorquato", "@torquatoodontologia", "@clinica.balec"],
  
  // Hero and biography photos
  heroImage: "https://i.imgur.com/YZfFjYd.jpeg",
  quemSouImage: "https://i.imgur.com/LOpgN8A.jpeg",
  
  // Carousel of expert in action
  expertPhotos: [
    {
      url: "https://i.imgur.com/YZfFjYd.jpeg",
      caption: "Dr. Clóvis Torquato — Planejamento Digital de Alta Precisão"
    },
    {
      url: "https://i.imgur.com/LOpgN8A.jpeg",
      caption: "Atendimento Humanizado focado no Bem-estar do Paciente"
    },
    {
      url: "https://i.imgur.com/utPWHgv.jpeg",
      caption: "Execução Clínica Detalhada e Infraestrutura de Ponta"
    }
  ],
  
  // Clinical cases & transformational results (Before/After)
  // Ready for user to add more urls simply by adding to this array
  socialProofImages: [
    {
      url: "https://i.imgur.com/SHwwlpt.jpeg",
      title: "Transformação Estética Funcional do Sorriso",
      category: "Lentes de Porcelana"
    },
    {
      url: "https://i.imgur.com/NcCIn9N.jpeg",
      title: "Reabilitação Estética Avançada",
      category: "Sorriso Premium"
    },
    {
      url: "https://i.imgur.com/eQzzDta.jpeg",
      title: "Harmonia Facial e Dentária Integrada",
      category: "Planejamento Digital"
    },
    {
      url: "https://i.imgur.com/W7n5H4D.jpeg",
      title: "Restauração de Brilho e Textura Natural",
      category: "Estética Dental"
    },
    {
      url: "https://i.imgur.com/fxGOCid.jpeg",
      title: "Alinhamento e Clareamento Integrado",
      category: "Lentes de Contato"
    },
    {
      url: "https://i.imgur.com/DwsDyVJ.jpeg",
      title: "Correção de Proporções e Eixo do Sorriso",
      category: "Sorriso Natural"
    },
    {
      url: "https://i.imgur.com/wcx5W53.jpeg",
      title: "Remodelação Estética com Foco Duradouro",
      category: "Reabilitação Oral"
    },
    {
      url: "https://i.imgur.com/XEAputE.jpeg",
      title: "Soluções de Alta Durabilidade e Estética",
      category: "Procedimento Premium"
    }
  ],
  
  // High value pillars / trust badges
  differentials: [
    {
      title: "Planejamento Sorriso Para Toda a Vida",
      description: "Nenhum sorriso é tratado de forma genérica. Seu projeto é desenhado sob medida para harmonizar com sua face, mastigação e personalidade."
    },
    {
      title: "Diagnóstico Certo e Tridimensional",
      description: "Uso de tecnologias modernas de imagem para descobrir a real necessidade biológica e estética antes de qualquer desgaste ou intervenção."
    },
    {
      title: "Execução Clínica de Extrema Precisão",
      description: "Procedimentos minuciosos sob magnificação e com técnicas de alta performance, garantindo conforto máximo e intervenção assertiva."
    },
    {
      title: "Resultados de Alta Durabilidade",
      description: "Materiais da mais alta qualidade mundial combinados com biocompatibilidade, projetados para que você esqueça problemas odontológicos por décadas."
    },
    {
      title: "Atendimento Exclusivo Pelo Próprio Expert",
      description: "Você não será atendido por assistentes em rotatividade. Todo o diagnóstico, cirurgia e acabamento são realizados pessoalmente pelo Dr. Clóvis."
    },
    {
      title: "Sem Pressa, Com Transparência Integral",
      description: "Consultas com tempo dedicado para você entender cada etapa, sem jargões complexos e com total clareza sobre investimentos e etapas."
    }
  ],
  
  // Simple step-by-step path to the consultation
  steps: [
    {
      number: "01",
      title: "Contato Ágil no WhatsApp",
      description: "Clique em qualquer botão nesta página. Você falará diretamente com nossa equipe especializada para agendar seu melhor horário."
    },
    {
      number: "02",
      title: "Sua Primeira Consulta de Avaliação",
      description: "Uma sessão detalhada de escuta, diagnóstico visual inicial e alinhamento de expectativas. Sem compromisso."
    },
    {
      number: "03",
      title: "Apresentação do Seu Plano Mestre",
      description: "Você receberá o diagnóstico preciso, a projeção visual do seu novo sorriso e as etapas claras de execução com total transparência."
    }
  ]
};
