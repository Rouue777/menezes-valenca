import type { PracticeArea } from "@/types/content";

export const practiceAreas = [
  {
    id: "direito-empresarial",
    number: "01",
    title: "Direito Empresarial",
    description: "Orientação jurídica para organização de relações empresariais, prevenção de riscos e suporte a decisões estratégicas.",
    topics: [
      "relações societárias",
      "obrigações empresariais",
      "prevenção de conflitos",
      "suporte jurídico recorrente",
    ],
  },
  {
    id: "contratos",
    number: "02",
    title: "Contratos",
    description: "Elaboração, análise e revisão de instrumentos contratuais, com atenção à clareza, ao equilíbrio e à prevenção de riscos.",
    topics: [
      "contratos empresariais",
      "contratos de prestação de serviços",
      "revisão de cláusulas",
      "negociação contratual",
    ],
  },
  {
    id: "direito-civil",
    number: "03",
    title: "Direito Civil",
    description: "Atuação consultiva e contenciosa em relações privadas, obrigações, responsabilidade civil e questões patrimoniais.",
    topics: [
      "obrigações",
      "responsabilidade civil",
      "relações patrimoniais",
      "prevenção e condução de litígios",
    ],
  },
] satisfies PracticeArea[];
