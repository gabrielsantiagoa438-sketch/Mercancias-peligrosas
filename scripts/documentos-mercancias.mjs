export const ERG_ANDROID_APP = {
  title: "GRE para Android",
  description:
    "Aplicación oficial de la Guía de Respuesta en caso de Emergencias (GRE) de PHMSA. Permite consultar números ONU, peligros, precauciones y orientación inicial para primeros respondedores durante incidentes con mercancías peligrosas. Disponible en español.",
  url: "https://play.google.com/store/apps/details?id=gov.nih.nlm.erg2012&hl=es_CO",
  meta: "Android · Google Play · PHMSA",
};

export const DOCUMENT_GROUPS = [
  {
    id: "normativa",
    title: "Normativa y marco legal",
    lead: "Disposiciones legales y técnicas que rigen el transporte de mercancías peligrosas en Colombia.",
    items: [
      {
        source: "Decreto 1496 de 2018.pdf",
        title: "Decreto 1496 de 2018",
        description:
          "Reglamenta el transporte terrestre automotor de carga por carretera y establece obligaciones para conductores, empresas y operadores logísticos de mercancías peligrosas.",
      },
      {
        source: "Resolución No. 1223 de 2014 (1).pdf",
        title: "Resolución 1223 de 2014",
        description:
          "Adopta el Sistema Globalmente Armonizado (SGA) en Colombia y define criterios de clasificación, etiquetado y fichas de seguridad para sustancias químicas.",
      },
      {
        source: "CODIGO NACIONAL DE TRANSITO.pdf",
        title: "Código Nacional de Tránsito",
        description:
          "Ley 769 de 2002. Marco jurídico del tránsito terrestre: licencias, infracciones, documentación del vehículo y deberes del conductor en vía pública.",
      },
      {
        source: "unece.pdf",
        title: "Acuerdo europeo UNECE (transporte internacional)",
        description:
          "Referencia del Acuerdo europeo sobre transporte internacional de mercancías peligrosas por carretera (ADR) y lineamientos de armonización internacional.",
      },
    ],
  },
  {
    id: "sga",
    title: "Sistema Globalmente Armonizado (SGA)",
    lead: "Cartillas y guías para clasificación, etiquetado y comunicación de peligros químicos.",
    items: [
      {
        source: "06-10-2022 Cartilla SGA.pdf",
        title: "Cartilla SGA",
        description:
          "Introducción al Sistema Globalmente Armonizado: pictogramas, frases H y P, y criterios de clasificación de sustancias y mezclas.",
      },
      {
        source: "Cartilla SGA (2).pdf",
        title: "Cartilla SGA — complemento",
        description:
          "Material de apoyo sobre implementación del SGA en operaciones de transporte, almacenamiento y manipulación de productos químicos.",
      },
      {
        source: "ASPECTOS_GENERALES.pdf",
        title: "Aspectos generales del transporte de MP",
        description:
          "Conceptos fundamentales: definiciones, roles de los actores de la cadena logística, riesgos y principios de prevención en carretera.",
      },
      {
        source: "CARTILLA_SALUD_Y_SEGURIDAD.pdf",
        title: "Cartilla de salud y seguridad",
        description:
          "Medidas de protección personal, exposición ocupacional, primeros auxilios básicos y buenas prácticas de higiene en el manejo de mercancías peligrosas.",
      },
    ],
  },
  {
    id: "emergencias",
    title: "Emergencias y respuesta inicial",
    lead: "Herramientas de consulta para actuar con seguridad ante un incidente en carretera.",
    items: [
      {
        source: "GRE2024-_Guia-Respuesta-Emergencias.pdf",
        title: "GRE 2024 — Guía de Respuesta en Emergencias",
        description:
          "Guía de Respuesta en caso de Emergencias (ERG) edición 2024. Consulta por número ONU las medidas iniciales de aislamiento, evacuación y control del incidente.",
      },
      {
        source: "Libro púrpura.pdf",
        title: "Libro púrpura",
        description:
          "Manual de referencia sobre identificación de sustancias, compatibilidad química y procedimientos de respuesta para emergencias con materiales peligrosos.",
      },
    ],
  },
  {
    id: "clases-onu",
    title: "Cartillas por clase ONU",
    lead: "Documentos técnicos organizados según la clasificación de mercancías peligrosas.",
    items: [
      {
        source: "CLASE_1.pdf",
        title: "Clase 1 — Explosivos",
        description: "Propiedades, divisiones 1.1 a 1.6, compatibilidad, embalaje y precauciones para el transporte de explosivos.",
      },
      {
        source: "Cartilla Gases VF_GAADS MP.pdf",
        title: "Clase 2 — Gases",
        description: "Gases comprimidos, licuados, refrigerados y disueltos. Riesgos de presión, asfixia, inflamabilidad y toxicidad.",
      },
      {
        source: "Cartilla 3 Líquidos inflamables -Versión 18_03_2024_16-20.pdf",
        title: "Clase 3 — Líquidos inflamables",
        description: "Criterios de clasificación, puntos de inflamación, embalaje autorizado y medidas de control de fuentes de ignición.",
      },
      {
        source: "CLASE_3.pdf",
        title: "Clase 3 — Líquidos inflamables (complemento)",
        description: "Material adicional sobre almacenamiento, segregación y transporte seguro de líquidos inflamables.",
      },
      {
        source: "Cartilla Solidos inflamables_VFF.pdf",
        title: "Clase 4 — Sólidos inflamables",
        description: "Sustancias propensas a combustión espontánea, reacción con agua y riesgos térmicos en manipulación y transporte.",
      },
      {
        source: "CLASE_4.pdf",
        title: "Clase 4 — Sólidos inflamables (complemento)",
        description: "División 4.1, 4.2 y 4.3: compatibilidad, señalización y procedimientos de carga y descarga.",
      },
      {
        source: "CLASE_5.pdf",
        title: "Clase 5 — Sustancias oxidantes",
        description: "Oxidantes y peróxidos orgánicos: reacciones peligrosas, segregación e incompatibilidad con materiales combustibles.",
      },
      {
        source: "CLASE_6_1.pdf",
        title: "Clase 6 — Tóxicas (parte 1)",
        description: "Sustancias tóxicas por inhalación, ingestión o contacto. Riesgos para la salud y medidas de contención.",
      },
      {
        source: "CLASE_6_2.pdf",
        title: "Clase 6 — Infecciosas (parte 2)",
        description: "Sustancias infecciosas: bioseguridad, embalaje especial y protocolos para transporte de material biológico peligroso.",
      },
      {
        source: "Cartilla Sustancias Toxicas Infecciosas_VF.pdf",
        title: "Cartilla — Tóxicas e infecciosas",
        description: "Guía integrada sobre manipulación, EPP y respuesta ante derrames de sustancias tóxicas o agentes infecciosos.",
      },
      {
        source: "CLASE_7.pdf",
        title: "Clase 7 — Material radiactivo",
        description: "Transporte de material radiactivo: categorías, blindaje, distancias de exclusión y requisitos documentales.",
      },
      {
        source: "1 agosto_Cartilla 8. Sustancias Corrosivas (1) (1).pdf",
        title: "Clase 8 — Sustancias corrosivas",
        description: "Ácidos, bases y sustancias que atacan tejidos vivos y materiales. Precauciones de manipulación y neutralización.",
      },
      {
        source: "CLASE_8.pdf",
        title: "Clase 8 — Corrosivas (complemento)",
        description: "Material adicional sobre embalaje, rotulación y compatibilidad de sustancias corrosivas en transporte.",
      },
      {
        source: "clase_9.pdf",
        title: "Clase 9 — Mercancías peligrosas varias",
        description: "Sustancias y objetos que presentan peligro en el transporte sin encajar en otras clases: baterías, asbestos, ambientalmente peligrosas.",
      },
      {
        source: "Cartilla GLP 2024.pdf",
        title: "Cartilla GLP 2024",
        description: "Gas licuado de petróleo (GLP): propiedades, recipientes, válvulas, fugas y procedimientos de emergencia específicos.",
      },
      {
        source: "clase_glp.pdf",
        title: "Clase GLP — Guía operativa",
        description: "Buenas prácticas para carga, transporte y descarga de GLP en vehículos autorizados y zonas de operación segura.",
      },
    ],
  },
];
