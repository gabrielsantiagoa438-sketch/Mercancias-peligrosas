const COURSE_PROGRESS_VERSION = "mercancias-peligrosas-v2";
const STORAGE_PREFIX = "curso-mercancias-peligrosas";
const CLASS_KEYS = ["1","2","3","4","5","6","7","8","9","10"];
const CLASS_PASS_PERCENT = 60;
const FINAL_PASS_SCORE = 22;
const EVAL_BANK_VERSION = "mercancias-gamificadas-v2";
const DEFAULT_EVAL_RULES = {
  quiz: "Selecciona una respuesta por pregunta. Cada acierto suma puntos.",
  scenario: "Analiza el caso y elige la actuación que controla mejor el riesgo.",
  game: "Completa el reto aplicando los procedimientos estudiados en el módulo."
};
const EVAL_GLOBAL_HELP = "<ul class=\"eval-help-list\">\n  <li>Activa la mecánica gamificada (<strong>el elemento gamificado del módulo</strong>) para recibir cada reto.</li>\n  <li>Responde <strong>10 preguntas</strong> del módulo. Necesitas al menos <strong>60%</strong> de aciertos.</li>\n  <li>Usa el botón <strong>Ayuda</strong> en cada pregunta para saber qué repasar (no revela la respuesta).</li>\n  <li>Puedes <strong>reiniciar la evaluación</strong> desde esta barra, el panel lateral o el botón superior.</li>\n  <li>Al entrar aquí, el asistente de voz se pausa para no interferir con la evaluación.</li>\n</ul>";
const FINAL_EVAL_GLOBAL_HELP = "<ul class=\"eval-help-list\">\n  <li>Completa la secuencia casino: <strong>ruleta → carta → dado → respuesta</strong>.</li>\n  <li>Presenta <strong>15 retos integradores</strong> de todos los módulos del curso.</li>\n  <li>Cada acierto suma <strong>2 puntos</strong>; el dado puede otorgar <strong>+1</strong> de bonificación.</li>\n  <li>Necesitas al menos <strong>22 puntos</strong> para aprobar la evaluación final.</li>\n  <li>Usa <strong>Ayuda</strong> en cada reto si necesitas orientación sobre qué repasar.</li>\n  <li>Puedes <strong>reiniciar la evaluación</strong> hasta lograr la aprobación.</li>\n</ul>";
const FINAL_EVAL_WHEEL_RULES = "Casino SERVIAL: 1) Gira la ruleta para elegir módulo. 2) Roba la carta del reto. 3) Lanza el dado (5 o 6 suma bonificación). 4) Responde antes de continuar.";
const FINAL_EVAL_RETO_RULES = "Selecciona una respuesta y revisa la explicación antes de continuar. Usa Ayuda si necesitas orientación.";
const FINAL_QUESTION_HINTS = {};
const FINAL_CATEGORY_HINTS = {
  "Marco legal, vehículo, documentos y obligaciones": "Repasa Modulo 1: Marco legal, vehículo, documentos y obligaciones.",
  "SGA, ONU, HDS, etiquetas y segregación": "Repasa Modulo 2: SGA, ONU, HDS, etiquetas y segregación.",
  "Divisiones 1.1 a 1.6, embalaje y emergencias": "Repasa Modulo 3: Divisiones 1.",
  "Gases comprimidos, licuados y tóxicos": "Repasa Modulo 4: Gases comprimidos, licuados y tóxicos.",
  "Punto de inflamación, cisternas, cargue": "Repasa Modulo 5: Punto de inflamación, cisternas, cargue.",
  "Divisiones 4.1, 4.2 y 4.3": "Repasa Modulo 6: Divisiones 4.",
  "Oxidantes, peróxidos, tóxicos e infecciosas": "Repasa Modulo 7: Oxidantes, peróxidos, tóxicos e infecciosas.",
  "Radioprotección, ácidos, bases": "Repasa Modulo 8: Radioprotección, ácidos, bases.",
  "MP varias, ambiente, operación integrada": "Repasa Modulo 9: MP varias, ambiente, operación integrada.",
  "Protocolos, SCI, respuesta coordinada y cierre del curso": "Repasa Modulo 10: Protocolos, SCI, respuesta coordinada y cierre del curso."
};
const MODULE_BY_LESSON = {
  "1": "1",
  "2": "1",
  "3": "1",
  "4": "1",
  "5": "1",
  "6": "1",
  "7": "1",
  "8": "2",
  "9": "2",
  "10": "2",
  "11": "2",
  "12": "2",
  "13": "2",
  "14": "3",
  "15": "3",
  "16": "3",
  "17": "3",
  "18": "4",
  "19": "4",
  "20": "4",
  "21": "4",
  "22": "5",
  "23": "5",
  "24": "5",
  "25": "5",
  "26": "6",
  "27": "6",
  "28": "6",
  "29": "6",
  "30": "7",
  "31": "7",
  "32": "7",
  "33": "7",
  "34": "7",
  "35": "8",
  "36": "8",
  "37": "8",
  "38": "8",
  "39": "8",
  "40": "9",
  "41": "9",
  "42": "9",
  "43": "10",
  "44": "10",
  "45": "10",
  "46": "10",
  "47": "10"
};
const FIRST_LESSON_OF_MODULE = {
  "1": 1,
  "2": 8,
  "3": 14,
  "4": 18,
  "5": 22,
  "6": 26,
  "7": 30,
  "8": 35,
  "9": 40,
  "10": 43
};

const classData = {
  1: {
    title: "Marco legal, vehículo, documentos y obligaciones",
    quiz: [
        {
            "text": "El Decreto 1079 de 2015 regula el transporte terrestre de:",
            "options": [
                "Solo pasajeros",
                "Mercancias peligrosas por carretera",
                "Solo carga general sin riesgo"
            ],
            "correct": 1,
            "explanation": "Marco normativo colombiano."
        },
        {
            "text": "El manifiesto de carga debe ser portado por:",
            "options": [
                "Solo el remitente",
                "El conductor durante todo el recorrido",
                "Solo la empresa en oficina"
            ],
            "correct": 1,
            "explanation": "Documento a bordo."
        },
        {
            "text": "La NTC 1692 trata sobre:",
            "options": [
                "Solo licencias de conduccion",
                "Transporte de mercancias peligrosas",
                "Solo SOAT"
            ],
            "correct": 1,
            "explanation": "Norma tecnica clave."
        },
        {
            "text": "Antes de iniciar el viaje el conductor debe:",
            "options": [
                "Inspeccionar el vehiculo",
                "Omitir revision si va tarde",
                "Transportar personas en compartimento de carga"
            ],
            "correct": 0,
            "explanation": "Inspeccion previa obligatoria."
        },
        {
            "text": "Prohibicion de transporte mixto incluye:",
            "options": [
                "Personas, animales o alimentos con MP",
                "Solo animales",
                "Solo documentos"
            ],
            "correct": 0,
            "explanation": "Decreto 1079."
        }
    ],
    scenario: {
        "text": "Antes de salir con carga peligrosa el conductor nota un extintor vencido y un rotulo UN borroso. Que hace?",
        "options": [
            {
                "text": "Sale igual para no retrasar la carga",
                "result": "Incumple requisitos del vehiculo.",
                "points": 0
            },
            {
                "text": "Reporta, corrige extintor y rotulado antes de operar",
                "result": "Correcto. Vehiculo en condiciones seguras.",
                "points": 2
            },
            {
                "text": "Oculta el rotulo con cinta",
                "result": "Prohibido y peligroso.",
                "points": 0
            }
        ]
    },
    game: {
        "type": "sort",
        "prompt": "Ordena documentos clave a bordo.",
        "steps": [
            "Manifiesto de carga",
            "Tarjeta de emergencia",
            "HDS del producto",
            "Licencia MP y SOAT"
        ]
    },
    evalRules: {
        "quiz": "Responde 10 retos del Mod. 1 mediante ruleta 3d de categorías.",
        "scenario": "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
        "game": "Gira la ruleta para seleccionar la categoría del reto. Responde la pregunta antes de volver a girar."
    }
  },
  2: {
    title: "SGA, ONU, HDS, etiquetas y segregación",
    quiz: [
        {
            "text": "El SGA armoniza:",
            "options": [
                "Solo precios de combustible",
                "Clasificacion y etiquetado de quimicos",
                "Solo velocidades en carretera"
            ],
            "correct": 1,
            "explanation": "Sistema Globalmente Armonizado."
        },
        {
            "text": "El numero ONU tiene:",
            "options": [
                "2 digitos",
                "4 digitos",
                "8 digitos"
            ],
            "correct": 1,
            "explanation": "Identificacion unica ONU."
        },
        {
            "text": "El panel naranja en vehiculos incluye:",
            "options": [
                "Solo placa del vehiculo",
                "Numero Kemler y numero ONU",
                "Solo nombre del conductor"
            ],
            "correct": 1,
            "explanation": "Rotulado vehicular."
        },
        {
            "text": "La tarjeta de emergencia cumple NTC:",
            "options": [
                "4532",
                "1692 sola",
                "4435 sola"
            ],
            "correct": 0,
            "explanation": "Documento a bordo."
        },
        {
            "text": "Segregacion codigo X significa:",
            "options": [
                "Sin restriccion",
                "Prohibido transportar juntas",
                "Separacion minima 3 m"
            ],
            "correct": 1,
            "explanation": "Tablas de compatibilidad."
        }
    ],
    scenario: {
        "text": "Recibe dos bultos: uno Clase 5.1 comburente y otro Clase 3 inflamable. El remitente pide cargarlos juntos sin separacion.",
        "options": [
            {
                "text": "Acepta porque van al mismo destino",
                "result": "Incompatibilidad critica.",
                "points": 0
            },
            {
                "text": "Rechaza o segrega segun tablas ONU",
                "result": "Correcto. Evita reaccion violenta.",
                "points": 2
            },
            {
                "text": "Los cubre con lona y listo",
                "result": "No sustituye segregacion.",
                "points": 0
            }
        ]
    },
    game: {
        "type": "identify",
        "prompt": "Selecciona elementos del panel naranja y etiquetado.",
        "items": [
            {
                "text": "Numero Kemler arriba",
                "correct": true,
                "explanation": "Identificacion del peligro."
            },
            {
                "text": "Numero ONU abajo",
                "correct": true,
                "explanation": "Cuatro digitos."
            },
            {
                "text": "Etiqueta rombo en bultos",
                "correct": true,
                "explanation": "Clase de peligro."
            },
            {
                "text": "Solo logo de la empresa",
                "correct": false,
                "explanation": "No reemplaza rotulado ONU."
            },
            {
                "text": "HDS seccion 14 transporte",
                "correct": true,
                "explanation": "Fuente de clasificacion."
            }
        ]
    },
    evalRules: {
        "quiz": "Responde 10 retos del Mod. 2 mediante dado 3d de retos.",
        "scenario": "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
        "game": "Lanza el dado para recibir el siguiente reto del módulo. Cada lanzamiento activa una nueva pregunta."
    }
  },
  3: {
    title: "Divisiones 1.1 a 1.6, embalaje y emergencias",
    quiz: [
        {
            "text": "Clase 1 corresponde a:",
            "options": [
                "Gases",
                "Explosivos",
                "Corrosivos"
            ],
            "correct": 1,
            "explanation": "Clasificacion ONU."
        },
        {
            "text": "Division 1.1 implica riesgo de:",
            "options": [
                "Explosion de toda la masa",
                "Solo olor leve",
                "Solo corrosion"
            ],
            "correct": 0,
            "explanation": "Mayor riesgo explosivo."
        },
        {
            "text": "Ejemplo Clase 1:",
            "options": [
                "Propano",
                "Dinamita",
                "Gasolina"
            ],
            "correct": 1,
            "explanation": "UN 0082 dinamita."
        },
        {
            "text": "Ante incendio con explosivos se debe:",
            "options": [
                "Evacuar a distancia segura",
                "Acercarse a apagar con agua siempre",
                "Ignorar y continuar ruta"
            ],
            "correct": 0,
            "explanation": "Seguridad primero."
        },
        {
            "text": "Embalaje Clase 1 requiere:",
            "options": [
                "Homologacion UN segun NTC 4702-1",
                "Cualquier caja de carton",
                "Sin etiqueta"
            ],
            "correct": 0,
            "explanation": "Embalaje certificado."
        }
    ],
    scenario: {
        "text": "Detiene el vehiculo porque escucha un crujido en caja con fuegos artificiales (Clase 1.4). Hay olor a quemado leve.",
        "options": [
            {
                "text": "Abrir caja con herramienta metalica",
                "result": "Riesgo de ignicion.",
                "points": 0
            },
            {
                "text": "Evacuar, acordonar y llamar bomberos especializados",
                "result": "Correcto. Clase 1.",
                "points": 2
            },
            {
                "text": "Rocíar agua dentro de la caja cerrada",
                "result": "Puede empeorar segun producto.",
                "points": 0
            }
        ]
    },
    game: {
        "type": "truefalse",
        "prompt": "Verdadero o falso — Clase 1.",
        "statements": [
            {
                "text": "Division 1.1 es explosion de toda la masa.",
                "correct": true,
                "explanation": "Mayor riesgo."
            },
            {
                "text": "Pirotecnia puede ser division 1.4.",
                "correct": true,
                "explanation": "Bajo riesgo relativo."
            },
            {
                "text": "Explosivos pueden transportarse con alimentos.",
                "correct": false,
                "explanation": "Prohibido transporte mixto."
            },
            {
                "text": "Embalaje requiere homologacion UN.",
                "correct": true,
                "explanation": "NTC 4702-1."
            }
        ]
    },
    evalRules: {
        "quiz": "Responde 10 retos del Mod. 3 mediante mazo de cartas de seguridad.",
        "scenario": "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
        "game": "Roba una carta del mazo de seguridad para descubrir el reto. Solo puedes robar una carta por ronda."
    }
  },
  4: {
    title: "Gases comprimidos, licuados y tóxicos",
    quiz: [
        {
            "text": "Division 2.1 son gases:",
            "options": [
                "Inflamables",
                "No toxicos siempre",
                "Solidos"
            ],
            "correct": 0,
            "explanation": "Clase 2."
        },
        {
            "text": "GLP es un gas:",
            "options": [
                "Licuado",
                "Solido",
                "Criogenico siempre"
            ],
            "correct": 0,
            "explanation": "Estado en cilindro/cisterna."
        },
        {
            "text": "Cloro pertenece a division:",
            "options": [
                "2.3 toxico",
                "2.2 inerte",
                "3 inflamable"
            ],
            "correct": 0,
            "explanation": "Gas toxico UN 1017."
        },
        {
            "text": "Fuga de gas inflamable requiere:",
            "options": [
                "Eliminar fuentes de ignicion",
                "Encender luces del vehiculo",
                "Fumar para evaluar olor"
            ],
            "correct": 0,
            "explanation": "Riesgo de explosion."
        },
        {
            "text": "Aire comprimido es division:",
            "options": [
                "2.2",
                "2.1",
                "2.3"
            ],
            "correct": 0,
            "explanation": "No inflamable no toxico."
        }
    ],
    scenario: {
        "text": "Fuga leve de propano (2.1) en valvula de cisterna en area abierta con viento a favor.",
        "options": [
            {
                "text": "Encender motor para mover rapido el vehiculo",
                "result": "Fuente de ignicion.",
                "points": 0
            },
            {
                "text": "Cerrar valvula si es seguro, evacuar y alertar a favor del viento",
                "result": "Correcto. Gas inflamable.",
                "points": 2
            },
            {
                "text": "Reparar con soldadura in situ",
                "result": "Extremadamente peligroso.",
                "points": 0
            }
        ]
    },
    game: {
        "type": "matchcolor",
        "prompt": "Asocia division de gas con ejemplo.",
        "pairs": [
            {
                "situation": "Propano UN 1075",
                "color": "2.1"
            },
            {
                "situation": "Nitrógeno criogenico",
                "color": "2.2"
            },
            {
                "situation": "Cloro UN 1017",
                "color": "2.3"
            },
            {
                "situation": "Aire comprimido",
                "color": "2.2"
            }
        ],
        "colors": [
            "2.1",
            "2.2",
            "2.3"
        ]
    },
    evalRules: {
        "quiz": "Responde 10 retos del Mod. 4 mediante jackpot de categorías.",
        "scenario": "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
        "game": "Tira la palanca del jackpot. Cuando los tres símbolos coincidan, se activará la pregunta del reto."
    }
  },
  5: {
    title: "Punto de inflamación, cisternas, cargue",
    quiz: [
        {
            "text": "Clase 3 son:",
            "options": [
                "Liquidos inflamables",
                "Solidos inflamables",
                "Gases"
            ],
            "correct": 0,
            "explanation": "Punto de inflamacion <= 60 C."
        },
        {
            "text": "Gasolina es ejemplo de:",
            "options": [
                "Clase 3 UN 1203",
                "Clase 7",
                "Clase 9 sola"
            ],
            "correct": 0,
            "explanation": "Liquido inflamable."
        },
        {
            "text": "Riesgo estatico en liquidos exige:",
            "options": [
                "Puesta a tierra en trasvase",
                "Velocidad maxima sin limite",
                "Transporte sin tapa"
            ],
            "correct": 0,
            "explanation": "Conductividad baja."
        },
        {
            "text": "En cisternas se requiere espacio para:",
            "options": [
                "Dilatacion termica",
                "Pasajeros",
                "Alimentos"
            ],
            "correct": 0,
            "explanation": "Seguridad termica."
        },
        {
            "text": "Derrame de hidrocarburo se contiene con:",
            "options": [
                "Absorbentes y evitar desagues",
                "Agua a presion siempre",
                "Mezclar con otros productos"
            ],
            "correct": 0,
            "explanation": "Contencion."
        }
    ],
    scenario: {
        "text": "Durante descargue de gasolina siente olor fuerte y ve charco bajo manguera. Trabajador fuma a 5 metros.",
        "options": [
            {
                "text": "Pedir apagar cigarrillo, detener descargue y contener derrame",
                "result": "Correcto. Clase 3.",
                "points": 2
            },
            {
                "text": "Acelerar descargue para terminar rapido",
                "result": "Aumenta vapor inflamable.",
                "points": 0
            },
            {
                "text": "Lavar con agua al charco hacia desague",
                "result": "Contamina y mantiene riesgo.",
                "points": 0
            }
        ]
    },
    game: {
        "type": "truefalse",
        "prompt": "Clase 3 — liquidos inflamables.",
        "statements": [
            {
                "text": "Punto de inflamacion <= 60 C clasifica Clase 3.",
                "correct": true,
                "explanation": "Criterio ONU."
            },
            {
                "text": "Trasvase requiere conexion a tierra.",
                "correct": true,
                "explanation": "Estatica."
            },
            {
                "text": "Cisterna no necesita espacio de dilatacion.",
                "correct": false,
                "explanation": "Seguridad termica."
            },
            {
                "text": "Gasolina es UN 1203.",
                "correct": true,
                "explanation": "Ejemplo comun."
            }
        ]
    },
    evalRules: {
        "quiz": "Responde 10 retos del Mod. 5 mediante ruleta 3d de categorías.",
        "scenario": "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
        "game": "Gira la ruleta para seleccionar la categoría del reto. Responde la pregunta antes de volver a girar."
    }
  },
  6: {
    title: "Divisiones 4.1, 4.2 y 4.3",
    quiz: [
        {
            "text": "Division 4.3 reacciona con:",
            "options": [
                "Agua liberando gases inflamables",
                "Solo aire frio",
                "Solo luz solar"
            ],
            "correct": 0,
            "explanation": "Metales alcalinos."
        },
        {
            "text": "Carbón activado es ejemplo de:",
            "options": [
                "4.2 combustion espontanea",
                "Clase 1",
                "Clase 8"
            ],
            "correct": 0,
            "explanation": "Calentamiento espontaneo."
        },
        {
            "text": "Fosforo rojo es division:",
            "options": [
                "4.1 solido inflamable",
                "2.1",
                "6.2"
            ],
            "correct": 0,
            "explanation": "UN 1338."
        },
        {
            "text": "Ante derrame 4.3 evite:",
            "options": [
                "Usar agua sin consultar tarjeta",
                "EPP y ventilacion",
                "Alertar bomberos"
            ],
            "correct": 0,
            "explanation": "Reaccion con agua."
        },
        {
            "text": "Clase 4 incluye:",
            "options": [
                "Tres divisiones 4.1 4.2 4.3",
                "Solo liquidos",
                "Solo gases"
            ],
            "correct": 0,
            "explanation": "Solidos y reactivos."
        }
    ],
    scenario: {
        "text": "Lluvia ligera cae sobre pallet con sodio metalico (4.3) mal cubierto en patio de descargue.",
        "options": [
            {
                "text": "Cubrir con lona seca, aislar y consultar tarjeta antes de usar agua",
                "result": "Correcto. Reactivo al agua.",
                "points": 2
            },
            {
                "text": "Rociar abundante agua para apagar humo",
                "result": "Libera hidrogeno inflamable.",
                "points": 0
            },
            {
                "text": "Mover con pala de metal sin EPP",
                "result": "Riesgo de reaccion y quemadura.",
                "points": 0
            }
        ]
    },
    game: {
        "type": "identify",
        "prompt": "Divisiones Clase 4.",
        "items": [
            {
                "text": "4.1 solidos inflamables",
                "correct": true,
                "explanation": "Fosforo rojo."
            },
            {
                "text": "4.2 combustion espontanea",
                "correct": true,
                "explanation": "Carbón activado."
            },
            {
                "text": "4.3 reactivos al agua",
                "correct": true,
                "explanation": "Sodio potasio."
            },
            {
                "text": "4.4 gases licuados",
                "correct": false,
                "explanation": "Es Clase 2."
            }
        ]
    },
    evalRules: {
        "quiz": "Responde 10 retos del Mod. 6 mediante dado 3d de retos.",
        "scenario": "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
        "game": "Lanza el dado para recibir el siguiente reto del módulo. Cada lanzamiento activa una nueva pregunta."
    }
  },
  7: {
    title: "Oxidantes, peróxidos, tóxicos e infecciosas",
    quiz: [
        {
            "text": "Nitrato amonico es Clase:",
            "options": [
                "5.1 comburente",
                "3 inflamable",
                "8 corrosivo"
            ],
            "correct": 0,
            "explanation": "Oxidante."
        },
        {
            "text": "Peroxidos organicos son division:",
            "options": [
                "5.2",
                "5.1 sola",
                "6.2"
            ],
            "correct": 0,
            "explanation": "Estructuras -O-O-."
        },
        {
            "text": "Plaguicidas suelen ser Clase:",
            "options": [
                "6.1 toxica",
                "2.2",
                "9 sola"
            ],
            "correct": 0,
            "explanation": "Toxicidad aguda."
        },
        {
            "text": "Muestras diagnosticas patogenas:",
            "options": [
                "6.2 infecciosa",
                "Clase 1",
                "Clase 4"
            ],
            "correct": 0,
            "explanation": "UN 3373."
        },
        {
            "text": "Comburentes deben segregarse de:",
            "options": [
                "Inflamables",
                "Agua potable sola",
                "Documentos"
            ],
            "correct": 0,
            "explanation": "Incompatibilidad critica."
        }
    ],
    scenario: {
        "text": "Choque menor perfora bulto de peroxido organico (5.2) con olor a solvente. Temperatura ambiente alta.",
        "options": [
            {
                "text": "Acercarse a tapar con trapos",
                "result": "Riesgo de descomposicion violenta.",
                "points": 0
            },
            {
                "text": "Evacuar, enfriar desde distancia y alertar bomberos hazmat",
                "result": "Correcto. Peroxido organico.",
                "points": 2
            },
            {
                "text": "Mezclar con combustible para diluir",
                "result": "Reaccion peligrosa.",
                "points": 0
            }
        ]
    },
    game: {
        "type": "sort",
        "prompt": "Ordena clases 5 y 6 por riesgo principal.",
        "steps": [
            "5.1 comburente",
            "5.2 peroxido organico",
            "6.1 toxica",
            "6.2 infecciosa"
        ]
    },
    evalRules: {
        "quiz": "Responde 10 retos del Mod. 7 mediante mazo de cartas de seguridad.",
        "scenario": "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
        "game": "Roba una carta del mazo de seguridad para descubrir el reto. Solo puedes robar una carta por ronda."
    }
  },
  8: {
    title: "Radioprotección, ácidos, bases",
    quiz: [
        {
            "text": "Materiales radiactivos son Clase:",
            "options": [
                "7",
                "8",
                "9"
            ],
            "correct": 0,
            "explanation": "Radionuclidos."
        },
        {
            "text": "Acido sulfurico es Clase:",
            "options": [
                "8 corrosivo",
                "3",
                "2.1"
            ],
            "correct": 0,
            "explanation": "UN 1830."
        },
        {
            "text": "Transporte radiactivo puede requerir:",
            "options": [
                "Carné de proteccion radiologica",
                "Solo licencia B1",
                "Ningun documento extra"
            ],
            "correct": 0,
            "explanation": "Clase 7."
        },
        {
            "text": "Exposicion a corrosivo en piel:",
            "options": [
                "Lavado abundante con agua",
                "Neutralizar sin EPP",
                "Ignorar si no hay dolor"
            ],
            "correct": 0,
            "explanation": "Primeros auxilios."
        },
        {
            "text": "Acidos fuertes con cianuros generan:",
            "options": [
                "Gas cianhídrico toxico",
                "Solo vapor de agua",
                "Solo espuma"
            ],
            "correct": 0,
            "explanation": "Incompatibilidad mortal."
        }
    ],
    scenario: {
        "text": "Derrame de acido sulfurico (8) sobre asfalto. Conductor sin guantes intenta detenerlo con arena.",
        "options": [
            {
                "text": "Usar EPP quimico, contener sin mezclar y neutralizar solo si HDS lo indica",
                "result": "Correcto. Corrosivo.",
                "points": 2
            },
            {
                "text": "Neutralizar con cianuro de sodio cercano",
                "result": "Genera gas mortal.",
                "points": 0
            },
            {
                "text": "Ignorar si no hay llamas",
                "result": "Corroe superficie y ambiente.",
                "points": 0
            }
        ]
    },
    game: {
        "type": "truefalse",
        "prompt": "Clases 7 y 8.",
        "statements": [
            {
                "text": "Clase 7 requiere control de dosis y blindaje.",
                "correct": true,
                "explanation": "Radioproteccion."
            },
            {
                "text": "Acido y base fuerte pueden reaccionar violentamente.",
                "correct": true,
                "explanation": "Incompatibilidad."
            },
            {
                "text": "Corrosivos no dañan metales del vehiculo.",
                "correct": false,
                "explanation": "Ataque quimico."
            },
            {
                "text": "Cesio-137 es material radiactivo.",
                "correct": true,
                "explanation": "Clase 7."
            }
        ]
    },
    evalRules: {
        "quiz": "Responde 10 retos del Mod. 8 mediante jackpot de categorías.",
        "scenario": "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
        "game": "Tira la palanca del jackpot. Cuando los tres símbolos coincidan, se activará la pregunta del reto."
    }
  },
  9: {
    title: "MP varias, ambiente, operación integrada",
    quiz: [
        {
            "text": "Clase 9 incluye:",
            "options": [
                "Mercancias peligrosas varias",
                "Solo explosivos",
                "Solo gases"
            ],
            "correct": 0,
            "explanation": "Asbesto, pilas litio, etc."
        },
        {
            "text": "Las pilas de litio en transporte son:",
            "options": [
                "Clase 9",
                "Clase 1",
                "Clase 7"
            ],
            "correct": 0,
            "explanation": "Mercancias varias."
        },
        {
            "text": "El asbesto en transporte se clasifica:",
            "options": [
                "Clase 9 UN 2212",
                "Clase 3",
                "Clase 2.1"
            ],
            "correct": 0,
            "explanation": "MP varias."
        },
        {
            "text": "Clase 9 puede requerir:",
            "options": [
                "Etiquetado especifico segun NTC",
                "Sin documentacion",
                "Sin rotulado"
            ],
            "correct": 0,
            "explanation": "Normativa ONU."
        },
        {
            "text": "Mercancias varias incluyen sustancias:",
            "options": [
                "Peligrosas en transporte pero fuera de otras clases",
                "Solo alimentos",
                "Solo documentos"
            ],
            "correct": 0,
            "explanation": "Definicion Clase 9."
        }
    ],
    scenario: {
        "text": "Debe transportar contenedor con pilas de litio (Clase 9) junto a solventes Clase 3. El cliente insiste en maximizar espacio sin segregacion.",
        "options": [
            {
                "text": "Acepta porque ambos son MP",
                "result": "Riesgo de incendio por incompatibilidad.",
                "points": 0
            },
            {
                "text": "Consulta tablas de segregacion y separa segun NTC",
                "result": "Correcto. Clase 9 con inflamables.",
                "points": 2
            },
            {
                "text": "Solo cubre con lona",
                "result": "No sustituye segregacion.",
                "points": 0
            }
        ]
    },
    game: {
        "type": "truefalse",
        "prompt": "Clase 9 — mercancias varias.",
        "statements": [
            {
                "text": "Incluye sustancias peligrosas no cubiertas por otras clases.",
                "correct": true,
                "explanation": "Definicion ONU."
            },
            {
                "text": "Pilas de litio pueden ser Clase 9.",
                "correct": true,
                "explanation": "Riesgo termico."
            },
            {
                "text": "No requiere etiquetado.",
                "correct": false,
                "explanation": "SGA y ONU aplican."
            },
            {
                "text": "Asbesto es UN 2212.",
                "correct": true,
                "explanation": "Ejemplo comun."
            }
        ]
    },
    evalRules: {
        "quiz": "Responde 10 retos del Mod. 9 mediante ruleta 3d de categorías.",
        "scenario": "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
        "game": "Gira la ruleta para seleccionar la categoría del reto. Responde la pregunta antes de volver a girar."
    }
  },
  10: {
    title: "Protocolos, SCI, respuesta coordinada y cierre del curso",
    quiz: [
        {
            "text": "Primer paso en emergencia quimica:",
            "options": [
                "Identificar sustancia y asegurar zona",
                "Recoger producto sin EPP",
                "Continuar conduciendo"
            ],
            "correct": 0,
            "explanation": "Atencion inicial."
        },
        {
            "text": "Un centro autorizado de informacion para emergencias quimicas asesora en:",
            "options": [
                "Emergencias quimicas",
                "Solo multas de transito",
                "Solo SOAT"
            ],
            "correct": 0,
            "explanation": "Apoyo especializado para incidentes quimicos."
        },
        {
            "text": "El SCI establece:",
            "options": [
                "Mando y control unificado",
                "Solo ventas de extintores",
                "Solo revision mecanica"
            ],
            "correct": 0,
            "explanation": "Sistema Comando de Incidentes."
        },
        {
            "text": "Ante derrame en carretera debe:",
            "options": [
                "Acordonar, identificar y notificar",
                "Ignorar si no hay llamas",
                "Mezclar productos para diluir"
            ],
            "correct": 0,
            "explanation": "Protocolo de emergencia."
        },
        {
            "text": "Para certificarse el curso basico requiere:",
            "options": [
                "60 horas y evaluaciones aprobadas",
                "Solo 2 horas",
                "Solo asistir sin evaluar"
            ],
            "correct": 0,
            "explanation": "Resolucion 15177."
        }
    ],
    scenario: {
        "text": "Accidente en tunel: fuga desconocida, dos personas con dificultad respiratoria. Usted conduce MP.",
        "options": [
            {
                "text": "Identificar carga con tarjeta/HDS, acordonar y activar el SCI y los centros autorizados",
                "result": "Correcto. Emergencia integrada.",
                "points": 2
            },
            {
                "text": "Arrastrar victimas sin proteccion",
                "result": "Contaminacion cruzada.",
                "points": 0
            },
            {
                "text": "Continuar sin reportar para evitar multa",
                "result": "Incumple protocolo y ley.",
                "points": 0
            }
        ]
    },
    game: {
        "type": "identify",
        "prompt": "Pasos de emergencia quimica.",
        "items": [
            {
                "text": "Identificar y evaluar",
                "correct": true,
                "explanation": "Paso 1."
            },
            {
                "text": "Asegurar y alertar",
                "correct": true,
                "explanation": "Paso 2."
            },
            {
                "text": "Notificar autoridades",
                "correct": true,
                "explanation": "Paso 3."
            },
            {
                "text": "Ocultar numero ONU",
                "correct": false,
                "explanation": "Informacion vital."
            },
            {
                "text": "Primeros auxilios segun HDS",
                "correct": true,
                "explanation": "Proteccion victimas."
            }
        ]
    },
    evalRules: {
        "quiz": "Responde 10 retos del Mod. 10 mediante dado 3d de retos.",
        "scenario": "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
        "game": "Lanza el dado para recibir el siguiente reto del módulo. Cada lanzamiento activa una nueva pregunta."
    }
  },
};

const finalQuestions = [
  { category: "Marco legal, vehículo, documentos y obligaciones", text: "El Decreto 1079 de 2015 regula el transporte terrestre de:", options: ["Solo pasajeros","Mercancias peligrosas por carretera","Solo carga general sin riesgo"], correct: 1, hint: "Repasa Mod. 1: Marco legal, vehículo, documentos y obligaciones. Enfócate en conocimiento técnico." },
  { category: "Marco legal, vehículo, documentos y obligaciones", text: "El manifiesto de carga debe ser portado por:", options: ["Solo el remitente","El conductor durante todo el recorrido","Solo la empresa en oficina"], correct: 1, hint: "Repasa Mod. 1: Marco legal, vehículo, documentos y obligaciones. Enfócate en conocimiento técnico." },
  { category: "Marco legal, vehículo, documentos y obligaciones", text: "La NTC 1692 trata sobre:", options: ["Solo licencias de conduccion","Transporte de mercancias peligrosas","Solo SOAT"], correct: 1, hint: "Repasa Mod. 1: Marco legal, vehículo, documentos y obligaciones. Enfócate en conocimiento técnico." },
  { category: "Marco legal, vehículo, documentos y obligaciones", text: "Antes de iniciar el viaje el conductor debe:", options: ["Inspeccionar el vehiculo","Omitir revision si va tarde","Transportar personas en compartimento de carga"], correct: 0, hint: "Repasa Mod. 1: Marco legal, vehículo, documentos y obligaciones. Enfócate en conocimiento técnico." },
  { category: "Marco legal, vehículo, documentos y obligaciones", text: "Prohibicion de transporte mixto incluye:", options: ["Personas, animales o alimentos con MP","Solo animales","Solo documentos"], correct: 0, hint: "Repasa Mod. 1: Marco legal, vehículo, documentos y obligaciones. Enfócate en conocimiento técnico." },
  { category: "SGA, ONU, HDS, etiquetas y segregación", text: "El SGA armoniza:", options: ["Solo precios de combustible","Clasificacion y etiquetado de quimicos","Solo velocidades en carretera"], correct: 1, hint: "Repasa Mod. 2: SGA, ONU, HDS, etiquetas y segregación. Enfócate en conocimiento técnico." },
  { category: "SGA, ONU, HDS, etiquetas y segregación", text: "El numero ONU tiene:", options: ["2 digitos","4 digitos","8 digitos"], correct: 1, hint: "Repasa Mod. 2: SGA, ONU, HDS, etiquetas y segregación. Enfócate en conocimiento técnico." },
  { category: "SGA, ONU, HDS, etiquetas y segregación", text: "El panel naranja en vehiculos incluye:", options: ["Solo placa del vehiculo","Numero Kemler y numero ONU","Solo nombre del conductor"], correct: 1, hint: "Repasa Mod. 2: SGA, ONU, HDS, etiquetas y segregación. Enfócate en conocimiento técnico." },
  { category: "SGA, ONU, HDS, etiquetas y segregación", text: "La tarjeta de emergencia cumple NTC:", options: ["4532","1692 sola","4435 sola"], correct: 0, hint: "Repasa Mod. 2: SGA, ONU, HDS, etiquetas y segregación. Enfócate en conocimiento técnico." },
  { category: "SGA, ONU, HDS, etiquetas y segregación", text: "Segregacion codigo X significa:", options: ["Sin restriccion","Prohibido transportar juntas","Separacion minima 3 m"], correct: 1, hint: "Repasa Mod. 2: SGA, ONU, HDS, etiquetas y segregación. Enfócate en conocimiento técnico." },
  { category: "Divisiones 1.1 a 1.6, embalaje y emergencias", text: "Clase 1 corresponde a:", options: ["Gases","Explosivos","Corrosivos"], correct: 1, hint: "Repasa Mod. 3: Divisiones 1.1 a 1.6, embalaje y emergencias. Enfócate en conocimiento técnico." },
  { category: "Divisiones 1.1 a 1.6, embalaje y emergencias", text: "Division 1.1 implica riesgo de:", options: ["Explosion de toda la masa","Solo olor leve","Solo corrosion"], correct: 0, hint: "Repasa Mod. 3: Divisiones 1.1 a 1.6, embalaje y emergencias. Enfócate en conocimiento técnico." },
  { category: "Divisiones 1.1 a 1.6, embalaje y emergencias", text: "Ejemplo Clase 1:", options: ["Propano","Dinamita","Gasolina"], correct: 1, hint: "Repasa Mod. 3: Divisiones 1.1 a 1.6, embalaje y emergencias. Enfócate en conocimiento técnico." },
  { category: "Divisiones 1.1 a 1.6, embalaje y emergencias", text: "Ante incendio con explosivos se debe:", options: ["Evacuar a distancia segura","Acercarse a apagar con agua siempre","Ignorar y continuar ruta"], correct: 0, hint: "Repasa Mod. 3: Divisiones 1.1 a 1.6, embalaje y emergencias. Enfócate en conocimiento técnico." },
  { category: "Divisiones 1.1 a 1.6, embalaje y emergencias", text: "Embalaje Clase 1 requiere:", options: ["Homologacion UN segun NTC 4702-1","Cualquier caja de carton","Sin etiqueta"], correct: 0, hint: "Repasa Mod. 3: Divisiones 1.1 a 1.6, embalaje y emergencias. Enfócate en conocimiento técnico." },
  { category: "Gases comprimidos, licuados y tóxicos", text: "Division 2.1 son gases:", options: ["Inflamables","No toxicos siempre","Solidos"], correct: 0, hint: "Repasa Mod. 4: Gases comprimidos, licuados y tóxicos. Enfócate en conocimiento técnico." },
  { category: "Gases comprimidos, licuados y tóxicos", text: "GLP es un gas:", options: ["Licuado","Solido","Criogenico siempre"], correct: 0, hint: "Repasa Mod. 4: Gases comprimidos, licuados y tóxicos. Enfócate en conocimiento técnico." },
  { category: "Gases comprimidos, licuados y tóxicos", text: "Cloro pertenece a division:", options: ["2.3 toxico","2.2 inerte","3 inflamable"], correct: 0, hint: "Repasa Mod. 4: Gases comprimidos, licuados y tóxicos. Enfócate en conocimiento técnico." },
  { category: "Gases comprimidos, licuados y tóxicos", text: "Fuga de gas inflamable requiere:", options: ["Eliminar fuentes de ignicion","Encender luces del vehiculo","Fumar para evaluar olor"], correct: 0, hint: "Repasa Mod. 4: Gases comprimidos, licuados y tóxicos. Enfócate en conocimiento técnico." },
  { category: "Gases comprimidos, licuados y tóxicos", text: "Aire comprimido es division:", options: ["2.2","2.1","2.3"], correct: 0, hint: "Repasa Mod. 4: Gases comprimidos, licuados y tóxicos. Enfócate en conocimiento técnico." },
  { category: "Punto de inflamación, cisternas, cargue", text: "Clase 3 son:", options: ["Liquidos inflamables","Solidos inflamables","Gases"], correct: 0, hint: "Repasa Mod. 5: Punto de inflamación, cisternas, cargue. Enfócate en conocimiento técnico." },
  { category: "Punto de inflamación, cisternas, cargue", text: "Gasolina es ejemplo de:", options: ["Clase 3 UN 1203","Clase 7","Clase 9 sola"], correct: 0, hint: "Repasa Mod. 5: Punto de inflamación, cisternas, cargue. Enfócate en conocimiento técnico." },
  { category: "Punto de inflamación, cisternas, cargue", text: "Riesgo estatico en liquidos exige:", options: ["Puesta a tierra en trasvase","Velocidad maxima sin limite","Transporte sin tapa"], correct: 0, hint: "Repasa Mod. 5: Punto de inflamación, cisternas, cargue. Enfócate en conocimiento técnico." },
  { category: "Punto de inflamación, cisternas, cargue", text: "En cisternas se requiere espacio para:", options: ["Dilatacion termica","Pasajeros","Alimentos"], correct: 0, hint: "Repasa Mod. 5: Punto de inflamación, cisternas, cargue. Enfócate en conocimiento técnico." },
  { category: "Punto de inflamación, cisternas, cargue", text: "Derrame de hidrocarburo se contiene con:", options: ["Absorbentes y evitar desagues","Agua a presion siempre","Mezclar con otros productos"], correct: 0, hint: "Repasa Mod. 5: Punto de inflamación, cisternas, cargue. Enfócate en conocimiento técnico." },
  { category: "Divisiones 4.1, 4.2 y 4.3", text: "Division 4.3 reacciona con:", options: ["Agua liberando gases inflamables","Solo aire frio","Solo luz solar"], correct: 0, hint: "Repasa Mod. 6: Divisiones 4.1, 4.2 y 4.3. Enfócate en conocimiento técnico." },
  { category: "Divisiones 4.1, 4.2 y 4.3", text: "Carbón activado es ejemplo de:", options: ["4.2 combustion espontanea","Clase 1","Clase 8"], correct: 0, hint: "Repasa Mod. 6: Divisiones 4.1, 4.2 y 4.3. Enfócate en conocimiento técnico." },
  { category: "Divisiones 4.1, 4.2 y 4.3", text: "Fosforo rojo es division:", options: ["4.1 solido inflamable","2.1","6.2"], correct: 0, hint: "Repasa Mod. 6: Divisiones 4.1, 4.2 y 4.3. Enfócate en conocimiento técnico." },
  { category: "Divisiones 4.1, 4.2 y 4.3", text: "Ante derrame 4.3 evite:", options: ["Usar agua sin consultar tarjeta","EPP y ventilacion","Alertar bomberos"], correct: 0, hint: "Repasa Mod. 6: Divisiones 4.1, 4.2 y 4.3. Enfócate en conocimiento técnico." },
  { category: "Divisiones 4.1, 4.2 y 4.3", text: "Clase 4 incluye:", options: ["Tres divisiones 4.1 4.2 4.3","Solo liquidos","Solo gases"], correct: 0, hint: "Repasa Mod. 6: Divisiones 4.1, 4.2 y 4.3. Enfócate en conocimiento técnico." },
  { category: "Oxidantes, peróxidos, tóxicos e infecciosas", text: "Nitrato amonico es Clase:", options: ["5.1 comburente","3 inflamable","8 corrosivo"], correct: 0, hint: "Repasa Mod. 7: Oxidantes, peróxidos, tóxicos e infecciosas. Enfócate en conocimiento técnico." },
  { category: "Oxidantes, peróxidos, tóxicos e infecciosas", text: "Peroxidos organicos son division:", options: ["5.2","5.1 sola","6.2"], correct: 0, hint: "Repasa Mod. 7: Oxidantes, peróxidos, tóxicos e infecciosas. Enfócate en conocimiento técnico." },
  { category: "Oxidantes, peróxidos, tóxicos e infecciosas", text: "Plaguicidas suelen ser Clase:", options: ["6.1 toxica","2.2","9 sola"], correct: 0, hint: "Repasa Mod. 7: Oxidantes, peróxidos, tóxicos e infecciosas. Enfócate en conocimiento técnico." },
  { category: "Oxidantes, peróxidos, tóxicos e infecciosas", text: "Muestras diagnosticas patogenas:", options: ["6.2 infecciosa","Clase 1","Clase 4"], correct: 0, hint: "Repasa Mod. 7: Oxidantes, peróxidos, tóxicos e infecciosas. Enfócate en conocimiento técnico." },
  { category: "Oxidantes, peróxidos, tóxicos e infecciosas", text: "Comburentes deben segregarse de:", options: ["Inflamables","Agua potable sola","Documentos"], correct: 0, hint: "Repasa Mod. 7: Oxidantes, peróxidos, tóxicos e infecciosas. Enfócate en conocimiento técnico." },
  { category: "Radioprotección, ácidos, bases", text: "Materiales radiactivos son Clase:", options: ["7","8","9"], correct: 0, hint: "Repasa Mod. 8: Radioprotección, ácidos, bases. Enfócate en conocimiento técnico." },
  { category: "Radioprotección, ácidos, bases", text: "Acido sulfurico es Clase:", options: ["8 corrosivo","3","2.1"], correct: 0, hint: "Repasa Mod. 8: Radioprotección, ácidos, bases. Enfócate en conocimiento técnico." },
  { category: "Radioprotección, ácidos, bases", text: "Transporte radiactivo puede requerir:", options: ["Carné de proteccion radiologica","Solo licencia B1","Ningun documento extra"], correct: 0, hint: "Repasa Mod. 8: Radioprotección, ácidos, bases. Enfócate en conocimiento técnico." },
  { category: "Radioprotección, ácidos, bases", text: "Exposicion a corrosivo en piel:", options: ["Lavado abundante con agua","Neutralizar sin EPP","Ignorar si no hay dolor"], correct: 0, hint: "Repasa Mod. 8: Radioprotección, ácidos, bases. Enfócate en conocimiento técnico." },
  { category: "Radioprotección, ácidos, bases", text: "Acidos fuertes con cianuros generan:", options: ["Gas cianhídrico toxico","Solo vapor de agua","Solo espuma"], correct: 0, hint: "Repasa Mod. 8: Radioprotección, ácidos, bases. Enfócate en conocimiento técnico." },
  { category: "MP varias, ambiente, operación integrada", text: "Clase 9 incluye:", options: ["Mercancias peligrosas varias","Solo explosivos","Solo gases"], correct: 0, hint: "Repasa Mod. 9: MP varias, ambiente, operación integrada. Enfócate en conocimiento técnico." },
  { category: "MP varias, ambiente, operación integrada", text: "Las pilas de litio en transporte son:", options: ["Clase 9","Clase 1","Clase 7"], correct: 0, hint: "Repasa Mod. 9: MP varias, ambiente, operación integrada. Enfócate en conocimiento técnico." },
  { category: "MP varias, ambiente, operación integrada", text: "El asbesto en transporte se clasifica:", options: ["Clase 9 UN 2212","Clase 3","Clase 2.1"], correct: 0, hint: "Repasa Mod. 9: MP varias, ambiente, operación integrada. Enfócate en conocimiento técnico." },
  { category: "MP varias, ambiente, operación integrada", text: "Clase 9 puede requerir:", options: ["Etiquetado especifico segun NTC","Sin documentacion","Sin rotulado"], correct: 0, hint: "Repasa Mod. 9: MP varias, ambiente, operación integrada. Enfócate en conocimiento técnico." },
  { category: "MP varias, ambiente, operación integrada", text: "Mercancias varias incluyen sustancias:", options: ["Peligrosas en transporte pero fuera de otras clases","Solo alimentos","Solo documentos"], correct: 0, hint: "Repasa Mod. 9: MP varias, ambiente, operación integrada. Enfócate en conocimiento técnico." },
  { category: "Protocolos, SCI, respuesta coordinada y cierre del curso", text: "Primer paso en emergencia quimica:", options: ["Identificar sustancia y asegurar zona","Recoger producto sin EPP","Continuar conduciendo"], correct: 0, hint: "Repasa Mod. 10: Protocolos, SCI, respuesta coordinada y cierre del curso. Enfócate en conocimiento técnico." },
  { category: "Protocolos, SCI, respuesta coordinada y cierre del curso", text: "Un centro autorizado de informacion para emergencias quimicas asesora en:", options: ["Emergencias quimicas","Solo multas de transito","Solo SOAT"], correct: 0, hint: "Repasa Mod. 10: Protocolos, SCI, respuesta coordinada y cierre del curso. Enfócate en conocimiento técnico." },
  { category: "Protocolos, SCI, respuesta coordinada y cierre del curso", text: "El SCI establece:", options: ["Mando y control unificado","Solo ventas de extintores","Solo revision mecanica"], correct: 0, hint: "Repasa Mod. 10: Protocolos, SCI, respuesta coordinada y cierre del curso. Enfócate en conocimiento técnico." },
  { category: "Protocolos, SCI, respuesta coordinada y cierre del curso", text: "Ante derrame en carretera debe:", options: ["Acordonar, identificar y notificar","Ignorar si no hay llamas","Mezclar productos para diluir"], correct: 0, hint: "Repasa Mod. 10: Protocolos, SCI, respuesta coordinada y cierre del curso. Enfócate en conocimiento técnico." },
  { category: "Protocolos, SCI, respuesta coordinada y cierre del curso", text: "Para certificarse el curso basico requiere:", options: ["60 horas y evaluaciones aprobadas","Solo 2 horas","Solo asistir sin evaluar"], correct: 0, hint: "Repasa Mod. 10: Protocolos, SCI, respuesta coordinada y cierre del curso. Enfócate en conocimiento técnico." },
];

let currentScore = 0;
let currentMaxScore = 0;
let currentStreak = 0;
let bestStreak = 0;
let correctCount = 0;
let wrongCount = 0;
let stepsCompleted = 0;
let stepsTotal = 0;

const SLOT_SYMBOLS = ["7", "⭐", "🔔", "✓", "💎", "🍀"];
let hudDisplayedScore = 0;
let hudDisplayedFinalScore = 0;
let classActivityState = { quiz: false, scenario: false, game: false };

function resetClassActivityState() {
  classActivityState = { quiz: false, scenario: false, game: false };
}

function markActivityDone(activity) {
  classActivityState[activity] = true;
}

function allClassActivitiesDone() {
  return classActivityState.quiz && classActivityState.scenario && classActivityState.game;
}

function storageGet(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch (_e) {
    return fallback;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, String(value));
    return true;
  } catch (_e) {
    return false;
  }
}

function storageRemove(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (_e) {
    return false;
  }
}

function classScorePercent(classKey) {
  return Number(storageGet(`${STORAGE_PREFIX}-${classKey}`, 0) || 0);
}

function isClassCompleted(classKey) {
  return storageGet(`${STORAGE_PREFIX}-${classKey}-complete`, "") === "1";
}

function isClassApproved(classKey) {
  return isClassCompleted(classKey) && classScorePercent(classKey) >= CLASS_PASS_PERCENT;
}

function isClassAccessible(classKey) {
  const key = String(classKey);
  const index = CLASS_KEYS.indexOf(key);
  if (index <= 0) return true;
  return isClassApproved(CLASS_KEYS[index - 1]);
}

function allClassesApproved() {
  return CLASS_KEYS.every((key) => isClassApproved(key));
}

function classKeyFromHref(href = "") {
  const evaluationMatch = href.match(/evaluacion-modulo-(\d+)\.html/i);
  if (evaluationMatch) return evaluationMatch[1];
  const classMatch = href.match(/clase(\d+)\.html/i);
  if (!classMatch) return null;
  const lessonId = classMatch[1];
  if (typeof MODULE_BY_LESSON !== "undefined" && MODULE_BY_LESSON[lessonId]) {
    return MODULE_BY_LESSON[lessonId];
  }
  return lessonId;
}

function showLockNotice(message) {
  let toast = document.querySelector(".course-lock-notice");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "course-lock-notice";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showLockNotice._timer);
  showLockNotice._timer = window.setTimeout(() => toast.classList.remove("show"), 4200);
}

function lockLink(link, locked, message) {
  if (!link) return;
  link.classList.toggle("is-locked", locked);
  if (locked) {
    link.setAttribute("aria-disabled", "true");
    link.title = message;
    if (!link.dataset.lockBound) {
      link.dataset.lockBound = "1";
      link.addEventListener("click", (event) => {
        if (link.classList.contains("is-locked")) {
          event.preventDefault();
          showLockNotice(message);
        }
      });
    }
  } else {
    link.removeAttribute("aria-disabled");
    link.removeAttribute("title");
  }
}

function applyNavLocks() {
  document.querySelectorAll(".module-nav a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href.includes("index.html") || href.includes("galeria-videos")) return;

    if (href.includes("evaluacion-final")) {
      lockLink(
        link,
        !allClassesApproved(),
        `Aprueba todos los modulos con al menos ${CLASS_PASS_PERCENT}% para abrir la evaluacion final.`,
      );
      return;
    }

    const classKey = classKeyFromHref(href);
    if (!classKey) return;
    lockLink(
      link,
      !isClassAccessible(classKey),
      `Completa el modulo anterior con al menos ${CLASS_PASS_PERCENT}% para continuar.`,
    );
  });
}

function applyFooterLocks() {
  document
    .querySelectorAll(
      ".footer-nav a, .footer-links a, .hero .pill-row a, body[data-page-type='home'] .module-card .doc-link",
    )
    .forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href.includes("index.html") || href.includes("galeria-videos")) return;

      if (href.includes("evaluacion-final")) {
        lockLink(
          link,
          !allClassesApproved(),
          `Aprueba todos los modulos con al menos ${CLASS_PASS_PERCENT}% para la evaluacion final.`,
        );
        return;
      }

      const classKey = classKeyFromHref(href);
      if (!classKey) return;

      let locked = !isClassAccessible(classKey);
      let message = `Necesitas al menos ${CLASS_PASS_PERCENT}% en el modulo anterior para avanzar.`;
      const pageType = document.body.dataset.pageType;
      const currentId = CLASS_KEYS.includes(pageType) ? pageType : null;
      if (!locked && currentId && Number(classKey) === Number(currentId) + 1 && !isClassApproved(currentId)) {
        locked = true;
        message = `Aprueba este modulo (${CLASS_PASS_PERCENT}% o mas) para abrir el Modulo ${classKey}.`;
      }

      lockLink(link, locked, message);
    });
}

function enforceCurrentPageAccess() {
  const pageType = String(document.body.dataset.pageType || "");
  if (pageType === "home" || pageType === "galeria" || pageType === "videos" || pageType === "siniestros") return true;

  if (pageType === "final") {
    if (!allClassesApproved()) {
      showLockNotice(
        `Debes aprobar todos los modulos con al menos ${CLASS_PASS_PERCENT}% antes de la evaluacion final.`,
      );
      window.setTimeout(() => {
        location.href = "./index.html";
      }, 1400);
      return false;
    }
    return true;
  }

  if (!CLASS_KEYS.includes(pageType)) return true;
  if (isClassAccessible(pageType)) return true;

  const index = CLASS_KEYS.indexOf(pageType);
  const prevKey = index > 0 ? CLASS_KEYS[index - 1] : null;
  showLockNotice(
    prevKey
      ? `Debes aprobar el Modulo ${prevKey} con al menos ${CLASS_PASS_PERCENT}% antes de continuar.`
      : "Este modulo aun no esta disponible.",
  );
  window.setTimeout(() => {
    const prevLessonId =
      prevKey && typeof FIRST_LESSON_OF_MODULE !== "undefined"
        ? FIRST_LESSON_OF_MODULE[prevKey]
        : prevKey;
    location.href = prevLessonId ? `./clase${prevLessonId}.html` : "./index.html";
  }, 1400);
  return false;
}

function applyProgressGates() {
  applyNavLocks();
  applyFooterLocks();
  refreshNavLockStates();
  initHomeChips();
  updateTopbarProgress();
}

function rememberTypewriterText(element) {
  if (!element || element.dataset.typewriterText) return;
  const text = element.textContent.trim();
  if (text) element.dataset.typewriterText = text;
}

function typewriteElement(element, { speed = 32 } = {}) {
  return new Promise((resolve) => {
    const text = (element.dataset.typewriterText || element.textContent).trim();
    if (!text) {
      resolve();
      return;
    }

    element.dataset.typewriterText = text;
    element.textContent = "";
    element.classList.remove("typewriter-waiting");
    element.classList.add("typewriter-active");
    element.setAttribute("aria-label", text);

    const cursor = document.createElement("span");
    cursor.className = "typewriter-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.textContent = "|";
    element.appendChild(cursor);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reducedMotion ? Math.min(speed, 6) : speed;

    let index = 0;
    const tick = () => {
      if (index < text.length) {
        cursor.before(document.createTextNode(text[index]));
        index += 1;
        setTimeout(tick, delay);
        return;
      }

      cursor.remove();
      element.classList.remove("typewriter-active");
      element.classList.add("typewriter-done");
      element.removeAttribute("aria-label");
      resolve();
    };

    tick();
  });
}

function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.92 && rect.bottom > window.innerHeight * 0.08;
}

function queueTypewriter(element, speed) {
  if (!element || element.dataset.typed === "1") return;
  element.dataset.typed = "1";
  rememberTypewriterText(element);
  element.textContent = "";
  element.classList.add("typewriter-waiting");
  return typewriteElement(element, { speed });
}

function revealCard(card) {
  if (!card || card.classList.contains("card-visible")) return;
  card.classList.add("card-visible");

  const title = card.querySelector(
    ":scope > .card-header h2, :scope > .card-header h3, :scope > h2, :scope > h3"
  );
  if (title?.classList.contains("typewriter-waiting") && title.dataset.typed !== "1") {
    const speed = title.tagName === "H3" ? 24 : 28;
    queueTypewriter(title, speed);
  }
}

function initCardAnimations() {
  const cards = document.querySelectorAll(
    ".grid .card, .activities .activity-card, .wheel-panel, .final-panel, .stats-slider, .report-section, .cifras-strip, body[data-page-type='siniestros'] .hero-card"
  );
  if (!cards.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  cards.forEach((card, index) => {
    card.classList.add("card-animate");
    card.style.setProperty("--card-delay", `${Math.min(index, 8) * 70}ms`);
  });

  if (reducedMotion) {
    cards.forEach(revealCard);
    return;
  }

  const revealWithDelay = (card) => {
    const delayValue = card.style.getPropertyValue("--card-delay").trim();
    const delay = Number.parseInt(delayValue, 10) || 0;
    window.setTimeout(() => revealCard(card), delay);
  };

  if (!("IntersectionObserver" in window)) {
    cards.forEach(revealWithDelay);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealWithDelay(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -8px 0px" }
  );

  cards.forEach((card) => {
    if (isInViewport(card)) {
      revealWithDelay(card);
    } else {
      observer.observe(card);
    }
  });

  window.setTimeout(() => {
    cards.forEach((card) => {
      if (!card.classList.contains("card-visible")) revealCard(card);
    });
  }, 2800);
}

function restoreStuckTypewriters() {
  document
    .querySelectorAll(".typewriter-waiting:not(.typewriter-done):not(.typewriter-active)")
    .forEach((element) => {
      const text = element.dataset.typewriterText;
      if (!text) return;
      element.textContent = text;
      element.classList.remove("typewriter-waiting");
      element.classList.add("typewriter-done");
    });
}

function initTypewriter() {
  const heroTitle = document.querySelector(".hero-card h1");
  const heroLead = document.querySelector(".hero-card .lead");
  const scrollTargets = document.querySelectorAll(
    ".grid .card > .card-header h2, .grid .card > .card-header h3, .grid .card > h2, .grid .card > h3, .activity-header h2, .wheel-panel h2, .final-panel h2, .report-section h2, .report-section h3, .report-section .expanded-note h3, .critical-card h3, .strategy-card h3"
  );

  rememberTypewriterText(heroTitle);
  rememberTypewriterText(heroLead);
  scrollTargets.forEach(rememberTypewriterText);

  if (heroTitle) {
    heroTitle.textContent = "";
    heroTitle.classList.add("typewriter-waiting");
  }
  if (heroLead) {
    heroLead.textContent = "";
    heroLead.classList.add("typewriter-waiting");
  }

  scrollTargets.forEach((target) => {
    target.textContent = "";
    target.classList.add("typewriter-waiting");
  });

  (async () => {
    if (heroTitle) await typewriteElement(heroTitle, { speed: 38 });
    if (heroLead) await typewriteElement(heroLead, { speed: 18 });
  })();

  const startScrollTarget = (target) => {
    const speed = target.tagName === "H3" ? 24 : 28;
    queueTypewriter(target, speed);
  };

  if (!scrollTargets.length) return;

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          startScrollTarget(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    scrollTargets.forEach((target) => {
      if (isInViewport(target)) {
        startScrollTarget(target);
      } else {
        observer.observe(target);
      }
    });
  } else {
    scrollTargets.forEach((target) => startScrollTarget(target));
  }

  window.setTimeout(restoreStuckTypewriters, 3200);
}

function createRadarRings(primaryClass, secondaryClass) {
  const ring1 = document.createElement("span");
  ring1.className = primaryClass;
  ring1.setAttribute("aria-hidden", "true");
  const ring2 = document.createElement("span");
  ring2.className = `${primaryClass} ${secondaryClass}`;
  ring2.setAttribute("aria-hidden", "true");
  return [ring1, ring2];
}

function equipWaveHost(element, hostClass, ringClass, ringClass2) {
  if (!element || element.classList.contains(hostClass)) return;
  if (element.disabled || element.classList.contains("is-locked")) return;
  if (element.closest(".alarm-host")) return;
  if (element.querySelector(`.${ringClass}`)) return;

  element.classList.add(hostClass);
  const rings = createRadarRings(ringClass, ringClass2);
  rings.forEach((ring) => element.insertBefore(ring, element.firstChild));
}

function wrapAlarmHost(element) {
  if (!element || element.closest(".alarm-host")) return;

  const host = document.createElement("div");
  host.className = "alarm-host alarm-host--block";
  element.parentNode.insertBefore(host, element);
  host.appendChild(element);

  const rings = createRadarRings("wave-ring", "wave-ring--2");
  rings.forEach((ring) => host.insertBefore(ring, host.firstChild));
}

function equipCardFluidWaves(card) {
  if (!card || card.querySelector(".card-hover-waves")) return;

  const waves = document.createElement("div");
  waves.className = "card-hover-waves";
  waves.setAttribute("aria-hidden", "true");
  waves.innerHTML =
    '<span class="card-fluid-wave card-fluid-wave--dark"></span>' +
    '<span class="card-fluid-wave card-fluid-wave--light"></span>';
  card.appendChild(waves);
}

function initCardFluidWaves() {
  document
    .querySelectorAll(
      ".grid .card:not(.chip-locked), .activities .activity-card, .wheel-panel, .final-panel, body[data-page-type='home'] .grid .module-card:not(.chip-locked)"
    )
    .forEach(equipCardFluidWaves);
}

let waveScanTimer = null;

function initWaveMicrointeractions() {
  document
    .querySelectorAll(
      ".grid .card:not(.chip-locked), .activities .activity-card, .wheel-panel, .final-panel, body[data-page-type='home'] .grid .module-card:not(.chip-locked)"
    )
    .forEach((el) => equipWaveHost(el, "card-wave-host", "card-wave-ring", "card-wave-ring--2"));

  document
    .querySelectorAll(
      ".course-nav .nav-pill, .course-nav .nav-dropdown-toggle, .course-nav summary.nav-dropdown-toggle, .module-nav a"
    )
    .forEach((el) => {
      if (el.classList.contains("is-locked")) return;
      equipWaveHost(el, "nav-wave-host", "nav-wave-ring", "nav-wave-ring--2");
    });

  document
    .querySelectorAll(".nav-btn.primary-btn, .nav-btn.success-btn, .nav-btn.warning-btn, .doc-link, .pill-row .nav-btn")
    .forEach((el) => {
      if (el.closest(".alarm-host")) return;
      equipWaveHost(el, "btn-wave-host", "btn-wave-ring", "btn-wave-ring--2");
    });

  document.querySelectorAll("[data-reset-scores]").forEach((el) => wrapAlarmHost(el));

  document.querySelectorAll(".grid .card.chip-locked").forEach((card) => {
    if (card.querySelector(".wave-ring")) return;
    card.classList.add("alarm-host");
    const rings = createRadarRings("wave-ring", "wave-ring--2");
    rings.forEach((ring) => card.insertBefore(ring, card.firstChild));
  });

  initCardFluidWaves();
}

function watchWaveDom() {
  const shell = document.querySelector(".app-shell");
  if (!shell || !("MutationObserver" in window)) return;

  const observer = new MutationObserver(() => {
    clearTimeout(waveScanTimer);
    waveScanTimer = window.setTimeout(initWaveMicrointeractions, 120);
  });

  observer.observe(shell, { childList: true, subtree: true });
}

function resolveAssetSrc(rawPath) {
  const cleaned = (rawPath || "").trim().replace(/\\/g, "/");
  if (!cleaned) return "";
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  if (cleaned.startsWith("./")) return cleaned;
  if (cleaned.startsWith("/")) return `.${cleaned}`;
  return `./${cleaned}`;
}

function altFromImagePath(path) {
  const base = path.split("/").pop()?.replace(/\.[^.]+$/, "") || "Imagen del modulo";
  return base.replace(/[-_]+/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function imagePathCandidates(rawPath) {
  const cleaned = (rawPath || "").trim().replace(/\\/g, "/");
  if (!cleaned) return [];

  const candidates = [];
  const add = (pathValue) => {
    const src = resolveAssetSrc(pathValue);
    if (src && !candidates.includes(src)) candidates.push(src);
  };

  add(cleaned);

  const baseNoExt = cleaned.replace(/\.(jpe?g|png|webp|gif)$/i, "");
  if (/\.jpe?g$/i.test(cleaned)) {
    add(`${baseNoExt}.webp`);
    add(`${baseNoExt}.png`);
  }

  if (/\.jpg\.png$/i.test(cleaned)) {
    add(cleaned.replace(/\.jpg\.png$/i, ".png"));
    add(cleaned.replace(/\.jpg\.png$/i, ".jpg"));
  }

  return candidates;
}

function imagePathFromPlaceholder(placeholder, label) {
  const dataPath = placeholder.getAttribute("data-ai-image-path")?.trim();
  if (dataPath) return dataPath;

  const codeInLabel = label?.querySelector("code")?.textContent?.trim();
  if (codeInLabel) return codeInLabel;

  const fileName = placeholder.getAttribute("data-ai-image-name")?.trim();
  if (fileName) {
    const folderMatch = label?.textContent?.match(/assets\/img\/[^/\s]+/)?.[0];
    if (folderMatch) return `${folderMatch}/${fileName}`;
    return fileName;
  }

  const labelText = label?.textContent?.trim() || "";
  const pathMatch = labelText.match(/assets\/img\/[^\s<]+/);
  return pathMatch?.[0] || "";
}

function probeImageLoad(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

async function resolveExistingImage(candidates) {
  const useImageProbe = window.location.protocol === "file:";

  for (const src of candidates) {
    if (useImageProbe) {
      if (await probeImageLoad(src)) return src;
      continue;
    }

    try {
      const response = await fetch(src, { method: "HEAD", cache: "no-store" });
      if (response.ok) return src;
    } catch (_) {
      if (await probeImageLoad(src)) return src;
    }
  }
  return null;
}

async function hydrateCardImagePlaceholder(placeholder) {
  const hydrationState = placeholder?.dataset.imageHydrated;
  if (!placeholder || hydrationState === "pending" || hydrationState === "done") return;

  const figure = placeholder.closest("figure.card-image");
  const label = figure?.querySelector(".card-image-label");
  const path = imagePathFromPlaceholder(placeholder, label);
  const candidates = imagePathCandidates(path);
  if (!candidates.length) return;

  placeholder.dataset.imageHydrated = "pending";

  const src = await resolveExistingImage(candidates);
  if (!src) {
    placeholder.dataset.imageHydrated = "failed";
    placeholder.setAttribute("data-image-missing", "1");
    const hint = path?.split("/").pop() || "imagen";
    placeholder.textContent = `No se encontro ${hint}. Coloca el archivo en assets/img/ (jpg o png).`;
    return;
  }

  const img = document.createElement("img");
  img.alt = altFromImagePath(path);
  img.decoding = "async";
  img.src = src;

  img.addEventListener(
    "load",
    () => {
      placeholder.replaceWith(img);
      if (label) label.hidden = true;
      if (figure) figure.classList.add("card-image-loaded");
      placeholder.dataset.imageHydrated = "done";
      initWaveMicrointeractions();
    },
    { once: true },
  );

  img.addEventListener(
    "error",
    () => {
      placeholder.dataset.imageHydrated = "failed";
      placeholder.setAttribute("data-image-missing", "1");
      const hint = path?.split("/").pop() || "imagen";
      placeholder.textContent = `No se pudo cargar ${hint}.`;
    },
    { once: true },
  );
}

function initCardImages() {
  document.querySelectorAll(".card-image-placeholder").forEach((placeholder) => {
    void hydrateCardImagePlaceholder(placeholder);
  });
}

let appBooted = false;

function initMobileNav() {
  if (document.querySelector(".module-nav.course-nav, .course-nav[data-enhanced='true']")) return;
  const topbar = document.querySelector(".topbar");
  if (!topbar || topbar.dataset.mobileNavReady === "1") return;

  const nav =
    document.getElementById("course-mobile-nav") || topbar.querySelector(".module-nav");
  if (!nav) return;

  topbar.dataset.mobileNavReady = "1";

  let row = topbar.querySelector(".topbar-row");
  const brand = topbar.querySelector(".brand");

  if (!row) {
    row = document.createElement("div");
    row.className = "topbar-row";
    topbar.insertBefore(row, topbar.firstChild);
    if (brand) row.appendChild(brand);
  } else if (brand && brand.parentElement !== row) {
    row.appendChild(brand);
  }

  let toggle = topbar.querySelector(".mobile-nav-toggle");
  if (!toggle) {
    toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "mobile-nav-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML =
      '<span class="mobile-nav-toggle-label">Menu</span>' +
      '<span class="mobile-nav-toggle-bars" aria-hidden="true">' +
      "<span></span><span></span><span></span></span>";
    row.appendChild(toggle);
  }

  nav.id = nav.id || "course-mobile-nav";
  toggle.setAttribute("aria-controls", nav.id);

  let overlay = document.querySelector(".mobile-nav-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "mobile-nav-overlay";
    overlay.hidden = true;
  }

  const mobileMq = window.matchMedia("(max-width: 980px)");

  const placeNavElements = () => {
    if (mobileMq.matches) {
      document.body.appendChild(overlay);
      document.body.appendChild(nav);
    } else {
      if (overlay.parentElement !== topbar) {
        topbar.appendChild(overlay);
      }
      if (nav.parentElement !== topbar) {
        topbar.appendChild(nav);
      }
    }
  };

  const closeMenu = () => {
    document.body.classList.remove("mobile-nav-open");
    toggle.setAttribute("aria-expanded", "false");
    overlay.hidden = true;
    document.body.style.overflow = "";
  };

  const openMenu = () => {
    placeNavElements();
    document.body.classList.add("mobile-nav-open");
    toggle.setAttribute("aria-expanded", "true");
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
  };

  toggle.addEventListener("click", () => {
    if (document.body.classList.contains("mobile-nav-open")) closeMenu();
    else openMenu();
  });

  overlay.addEventListener("click", closeMenu);
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const onViewportChange = () => {
    placeNavElements();
    if (!mobileMq.matches) closeMenu();
  };

  placeNavElements();

  if (typeof mobileMq.addEventListener === "function") {
    mobileMq.addEventListener("change", onViewportChange);
  } else if (typeof mobileMq.addListener === "function") {
    mobileMq.addListener(onViewportChange);
  }
}

const VOICE_ASSISTANT_KEY = "servial-voice-assistant-enabled";
const VOICE_ASSISTANT_POSITION_KEY = "servial-voice-assistant-position";
const VOICE_ASSISTANT_VOICE_KEY = "servial-voice-assistant-voice";
const CONTINUOUS_READING_KEY = "servial-voice-continuous-reading";
const COURSE_READING_PAGES = [
  { href: "index.html", label: "Inicio" },
  ...CLASS_KEYS.map((key) => ({ href: `clase${key}.html`, label: `Clase ${key}` })),
  { href: "evaluacion-final.html", label: "Evaluacion final" },
];
const EDGE_LATIN_VOICES = [
  { id: "es-CO-GonzaloNeural", label: "Gonzalo", region: "Colombia", lang: "es-CO" },
  { id: "es-MX-JorgeNeural", label: "Jorge", region: "Mexico", lang: "es-MX" },
  { id: "es-AR-TomasNeural", label: "Tomas", region: "Argentina", lang: "es-AR" },
  { id: "es-CL-LorenzoNeural", label: "Lorenzo", region: "Chile", lang: "es-CL" },
  { id: "es-US-AlonsoNeural", label: "Alonso", region: "Latino EE.UU.", lang: "es-US" },
  { id: "es-PE-AlexNeural", label: "Alex", region: "Peru", lang: "es-PE" },
  { id: "es-VE-SebastianNeural", label: "Sebastian", region: "Venezuela", lang: "es-VE" }
];
const DEFAULT_EDGE_VOICE_ID = "es-CO-GonzaloNeural";
const FEMALE_VOICE_HINTS =
  /\b(dalia|salome|elena|catalina|paloma|paulina|luciana|penelope|helena|sofia|maria|laura|monica|beatriz|isabella|raquel|sabina|ximena|renata|valentina|female|mujer|woman|girl)\b/i;
const MALE_VOICE_HINTS =
  /\b(jorge|gonzalo|miguel|diego|tomas|lorenzo|alonso|alex|sebastian|male|hombre|man|pablo|rodrigo|carlos|andres|felipe|marcelo|alvaro|juan|ricardo|eduardo|raul|hector)\b/i;
const ASSISTANT_AVATAR_VIDEO = "./assets/asistente-servial.mp4";
const ASSISTANT_AVATAR_VIDEO_WEBM = "./assets/asistente-servial.webm";
const ASSISTANT_AVATAR_POSTER = "./assets/asistente-servial.png";

function migrateLegacyVoiceKeys() {
  [
    ["educarte-voice-assistant-enabled", VOICE_ASSISTANT_KEY],
    ["educarte-voice-assistant-position", VOICE_ASSISTANT_POSITION_KEY],
    ["educarte-voice-assistant-voice", VOICE_ASSISTANT_VOICE_KEY],
    ["educarte-voice-continuous-reading", CONTINUOUS_READING_KEY],
    ["educarte-voice-assistant-intro", "servial-voice-assistant-intro"],
  ].forEach(([oldKey, newKey]) => {
    try {
      const val = localStorage.getItem(oldKey);
      if (val != null && localStorage.getItem(newKey) == null) {
        localStorage.setItem(newKey, val);
      }
    } catch (_e) {
      /* ignore */
    }
  });
}
const ASSISTANT_CHROMA_LUMINANCE = 220;
const ASSISTANT_CHROMA_SOFTNESS = 36;
const ASSISTANT_VIDEO_LOOP_TRIM_SEC = 0.05;
let voiceNarrationToken = 0;
let userScrollUntil = 0;
const USER_SCROLL_LOCK_MS = 1400;

function isDesktopPointer() {
  return window.matchMedia("(pointer: fine)").matches;
}

function markUserScrollIntent() {
  userScrollUntil = Date.now() + USER_SCROLL_LOCK_MS;
}

function initUserScrollGuard() {
  if (window.__servialScrollGuard) return;
  window.__servialScrollGuard = true;

  window.addEventListener("wheel", markUserScrollIntent, { passive: true });
  window.addEventListener("touchmove", markUserScrollIntent, { passive: true });
  window.addEventListener(
    "keydown",
    (event) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        markUserScrollIntent();
      }
    },
    { passive: true }
  );
}

let voiceAssistantState = {
  enabled: false,
  paused: false,
  speaking: false,
  currentCard: null,
  lastFinishedCard: null,
  currentUtterance: null,
  scrollTimer: null,
  bubbleTimer: null,
  voicesReady: false,
  dragging: false,
  dragMoved: false,
  userPinned: false,
  dragOffsetX: 0,
  dragOffsetY: 0,
  clickPinnedCard: null,
  clickPinTimer: null,
  edgeTtsReady: false,
  edgeTtsLoading: false,
  edgeTtsInstance: null,
  edgeTtsBlocked: false,
  edgeTtsFallbackNotified: false,
  currentAudio: null,
  currentAudioUrl: null,
  avatarChromaRaf: 0,
  continuousReading: false,
  narrationQueue: [],
  narrationIndex: 0,
  currentNarrationItem: null,
  narrationAdvanceTimer: 0
};

function supportsVoiceAssistant() {
  if (typeof window === "undefined") return false;
  if ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window) return true;
  return typeof Audio !== "undefined";
}

function hasNativeSpeechSynthesis() {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window &&
    !window.__servialSpeechPolyfill
  );
}

function isEdgeBrowser() {
  return /Edg\//.test(navigator.userAgent);
}

function loadEdgeTtsLibrary() {
  if (window.EdgeTTS) return Promise.resolve(window.EdgeTTS);
  if (voiceAssistantState.edgeTtsLoading) {
    return new Promise((resolve) => {
      const wait = window.setInterval(() => {
        if (window.EdgeTTS) {
          window.clearInterval(wait);
          resolve(window.EdgeTTS);
        }
      }, 120);
    });
  }

  voiceAssistantState.edgeTtsLoading = true;

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://unpkg.com/@andresaya/edge-tts@latest/dist/browser/edge-tts.umd.min.js";
    script.async = true;
    script.onload = () => {
      voiceAssistantState.edgeTtsLoading = false;
      resolve(window.EdgeTTS || null);
    };
    script.onerror = () => {
      voiceAssistantState.edgeTtsLoading = false;
      reject(new Error("No se pudo cargar el motor de voces latinas."));
    };
    document.head.appendChild(script);
  });
}

async function probeEdgeTtsAvailability() {
  if (voiceAssistantState.edgeTtsBlocked) return false;

  try {
    if (!voiceAssistantState.edgeTtsReady || !voiceAssistantState.edgeTtsInstance) {
      const ready = await initEdgeTtsEngine();
      if (!ready) return false;
    }

    const tts = voiceAssistantState.edgeTtsInstance;
    await tts.synthesize("Prueba de voz.", DEFAULT_EDGE_VOICE_ID);
    tts.getAudioData();
    return true;
  } catch {
    voiceAssistantState.edgeTtsBlocked = true;
    voiceAssistantState.edgeTtsReady = false;
    return false;
  }
}

function notifyEdgeTtsFallbackOnce() {
  if (voiceAssistantState.edgeTtsFallbackNotified) return;
  voiceAssistantState.edgeTtsFallbackNotified = true;
  showVoiceBubble("Voz latina no disponible ahora. Uso la voz masculina del navegador.");
}

function getFallbackLocalVoice() {
  const masculineLatin = getMasculineLocalSpanishVoices().find((voice) => isLatinLang(voice.lang));
  if (masculineLatin) return masculineLatin;

  const anyLatin = getAvailableLocalSpanishVoices().find((voice) => isLatinLang(voice.lang));
  if (anyLatin) return anyLatin;

  return getAvailableLocalSpanishVoices()[0] || null;
}

function markEdgeTtsUnavailable() {
  voiceAssistantState.edgeTtsBlocked = true;
  voiceAssistantState.edgeTtsReady = false;
  notifyEdgeTtsFallbackOnce();
}

async function initEdgeTtsEngine() {
  try {
    const EdgeTTSClass = await loadEdgeTtsLibrary();
    if (!EdgeTTSClass) return false;

    voiceAssistantState.edgeTtsInstance = new EdgeTTSClass();
    voiceAssistantState.edgeTtsReady = true;
    return true;
  } catch {
    voiceAssistantState.edgeTtsReady = false;
    return false;
  }
}

function getDefaultVoicePreference() {
  const edgeVoice = EDGE_LATIN_VOICES.find((voice) => voice.id === DEFAULT_EDGE_VOICE_ID) || EDGE_LATIN_VOICES[0];
  return { engine: "edge", ...edgeVoice };
}

function isMasculineLocalVoice(voice) {
  if (!voice) return false;
  const name = `${voice.name} ${voice.voiceURI}`.toLowerCase();
  if (FEMALE_VOICE_HINTS.test(name)) return false;
  return MALE_VOICE_HINTS.test(name);
}

function getMasculineLocalSpanishVoices() {
  return getAvailableLocalSpanishVoices().filter((voice) => isMasculineLocalVoice(voice));
}

function normalizeVoicePreference(option) {
  if (!option) return getDefaultVoicePreference();

  if (option.engine === "edge") {
    const edgeVoice = EDGE_LATIN_VOICES.find((voice) => voice.id === option.id);
    if (edgeVoice) return { engine: "edge", ...edgeVoice };
    return getDefaultVoicePreference();
  }

  if (option.engine === "local" && option.voice && isMasculineLocalVoice(option.voice) && isLatinLang(option.voice.lang)) {
    return {
      engine: "local",
      voice: option.voice,
      id: option.voice.voiceURI || option.voice.name,
    };
  }

  return getDefaultVoicePreference();
}

function migrateVoicePreferenceIfNeeded() {
  const saved = localStorage.getItem(VOICE_ASSISTANT_VOICE_KEY);
  if (!saved) return;

  const savedEdgeId = saved.startsWith("edge:") ? saved.slice(5) : null;
  const savedLocalId = saved.startsWith("local:") ? saved.slice(6) : saved.startsWith("edge:") ? null : saved;
  const isSavedAllowed =
    (savedEdgeId && EDGE_LATIN_VOICES.some((voice) => voice.id === savedEdgeId)) ||
    (savedLocalId &&
      getMasculineLocalSpanishVoices().some((voice) => (voice.voiceURI || voice.name) === savedLocalId));

  if (!isSavedAllowed) {
    setVoicePreference(getDefaultVoicePreference());
  }
}

function getVoicePreference() {
  const saved = localStorage.getItem(VOICE_ASSISTANT_VOICE_KEY);
  let preference = null;

  if (saved?.startsWith("edge:")) {
    const id = saved.slice(5);
    const edgeVoice = EDGE_LATIN_VOICES.find((voice) => voice.id === id);
    if (edgeVoice) preference = { engine: "edge", ...edgeVoice };
  } else if (saved?.startsWith("local:")) {
    const id = saved.slice(6);
    const localVoice = getMasculineLocalSpanishVoices().find(
      (voice) => voice.voiceURI === id || voice.name === id
    );
    if (localVoice) {
      preference = { engine: "local", voice: localVoice, id: localVoice.voiceURI || localVoice.name };
    }
  } else if (saved) {
    const legacyLocal = getMasculineLocalSpanishVoices().find(
      (voice) => voice.voiceURI === saved || voice.name === saved
    );
    if (legacyLocal) {
      preference = { engine: "local", voice: legacyLocal, id: legacyLocal.voiceURI || legacyLocal.name };
    }
  }

  return normalizeVoicePreference(preference || getDefaultVoicePreference());
}

function setVoicePreference(option) {
  if (!option) {
    localStorage.removeItem(VOICE_ASSISTANT_VOICE_KEY);
    return;
  }

  if (option.engine === "edge") {
    localStorage.setItem(VOICE_ASSISTANT_VOICE_KEY, `edge:${option.id}`);
    return;
  }

  localStorage.setItem(VOICE_ASSISTANT_VOICE_KEY, `local:${option.id}`);
}

function isLatinLang(lang = "") {
  const code = lang.toLowerCase();
  return code.startsWith("es-") && code !== "es-es";
}

function scoreSpanishVoice(voice) {
  if (!voice?.lang?.toLowerCase().startsWith("es")) return -1;

  let score = 0;
  const lang = voice.lang.toLowerCase();
  const name = `${voice.name} ${voice.voiceURI}`.toLowerCase();

  if (lang === "es-co") score += 140;
  else if (lang === "es-mx") score += 135;
  else if (lang === "es-us") score += 120;
  else if (lang.startsWith("es-") && lang !== "es-es") score += 105;
  else if (lang === "es-es") score += 45;

  const qualityHints = ["neural", "natural", "online", "premium", "wavenet", "google", "microsoft", "edge"];
  qualityHints.forEach((hint) => {
    if (name.includes(hint)) score += 24;
  });

  const latinNames = [
    "gonzalo",
    "jorge",
    "tomas",
    "lorenzo",
    "alonso",
    "alex",
    "sebastian",
    "miguel",
    "diego",
    "colombia",
    "mexico",
    "latino"
  ];
  latinNames.forEach((hint) => {
    if (name.includes(hint)) score += 18;
  });

  if (voice.localService === false) score += 16;
  if (voice.default) score += 4;
  if (name.includes("compact")) score -= 18;

  return score;
}

function getAvailableLocalSpanishVoices() {
  const voices = window.speechSynthesis.getVoices();
  const unique = new Map();

  voices
    .filter((voice) => voice.lang?.toLowerCase().startsWith("es"))
    .forEach((voice) => {
      const key = voice.voiceURI || voice.name;
      if (!unique.has(key)) unique.set(key, voice);
    });

  return Array.from(unique.values()).sort((a, b) => scoreSpanishVoice(b) - scoreSpanishVoice(a));
}

function getAvailableSpanishVoices() {
  return getAvailableLocalSpanishVoices();
}

function getSelectedVoiceOption() {
  return getVoicePreference();
}

function formatLocalVoiceLabel(voice) {
  const regionMap = {
    "es-CO": "Colombia",
    "es-MX": "Mexico",
    "es-AR": "Argentina",
    "es-CL": "Chile",
    "es-US": "Latino EE.UU.",
    "es-ES": "Espana"
  };
  const region = regionMap[voice.lang] || voice.lang.toUpperCase();
  const cleanName = voice.name
    .replace(/Microsoft\s+/gi, "")
    .replace(/Google\s+/gi, "")
    .replace(/\s*(Online|Natural|Neural)\s*/gi, " ")
    .trim();
  return `${cleanName} (${region})`;
}

function formatVoiceOptionLabel(option) {
  if (option.engine === "edge") {
    return `${option.label} (${option.region})`;
  }
  return formatLocalVoiceLabel(option.voice);
}

function getVoiceRegionShort(option = null) {
  const selected = option || getSelectedVoiceOption();
  if (!selected) return "AUTO";
  if (selected.engine === "edge") return selected.lang.split("-")[1]?.toUpperCase() || "LAT";
  return (selected.voice?.lang || "es").split("-")[1]?.toUpperCase() || "ES";
}

function getSpeechSettings(voice) {
  const lang = voice?.lang || "es-CO";

  if (lang === "es-MX") return { lang: "es-MX", rate: 0.9, pitch: 1.02 };
  if (lang === "es-CO") return { lang: "es-CO", rate: 0.92, pitch: 1 };
  if (lang === "es-US") return { lang: "es-US", rate: 0.91, pitch: 1.01 };
  if (lang.startsWith("es-")) return { lang, rate: 0.91, pitch: 1 };

  return { lang: "es-MX", rate: 0.9, pitch: 1.02 };
}

function getSpanishVoice() {
  const preference = getVoicePreference();
  if (preference.engine === "local" && preference.voice) return preference.voice;

  const voices = getMasculineLocalSpanishVoices();
  return (
    voices.find((voice) => isLatinLang(voice.lang)) ||
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("es")) ||
    null
  );
}

function createSpanishUtterance(text, voice = null) {
  const selectedVoice = voice || getSpanishVoice();
  const settings = getSpeechSettings(selectedVoice);
  const utterance = new SpeechSynthesisUtterance(text);

  if (selectedVoice) utterance.voice = selectedVoice;
  utterance.lang = settings.lang;
  utterance.rate = settings.rate;
  utterance.pitch = settings.pitch;

  return utterance;
}

function getVoicePreviewText(option) {
  if (option.engine === "edge") {
    if (option.lang === "es-CO") return "Hola, soy tu guia de CEA SERVIAL. Esta es mi voz con acento colombiano.";
    if (option.lang === "es-MX") return "Hola, soy tu guia de CEA SERVIAL. Esta es mi voz con acento mexicano.";
    return `Hola, soy tu guia de CEA SERVIAL. Esta es mi voz con acento ${option.region}.`;
  }

  const voice = option.voice;
  if (voice?.lang === "es-CO") return "Hola, soy tu guia de CEA SERVIAL. Esta es mi voz con acento colombiano.";
  if (voice?.lang === "es-MX") return "Hola, soy tu guia de CEA SERVIAL. Esta es mi voz con acento mexicano.";
  return "Hola, soy tu guia de CEA SERVIAL. Esta es mi voz en espanol.";
}

function setSelectedSpanishVoice(option) {
  setVoicePreference(option);
}

function isActiveNarrationToken(token) {
  return token === voiceNarrationToken;
}

function guardNarrationHandlers(handlers, token) {
  const guard = (fn) => (...args) => {
    if (!isActiveNarrationToken(token)) return;
    fn?.(...args);
  };

  return {
    onStart: guard(handlers.onStart),
    onEnd: guard(handlers.onEnd),
    onError: guard(handlers.onError),
  };
}

function invalidateNarrationPlayback() {
  voiceNarrationToken += 1;
  window.clearTimeout(voiceAssistantState.narrationAdvanceTimer);
  voiceAssistantState.narrationAdvanceTimer = 0;
  window.speechSynthesis.cancel();
  stopCurrentAudioPlayback();
  voiceAssistantState.currentUtterance = null;
  return voiceNarrationToken;
}

function scheduleAdvanceContinuousNarration(delay = 160) {
  window.clearTimeout(voiceAssistantState.narrationAdvanceTimer);
  const token = voiceNarrationToken;
  voiceAssistantState.narrationAdvanceTimer = window.setTimeout(() => {
    if (!isActiveNarrationToken(token)) return;
    advanceContinuousNarration();
  }, delay);
}

function setupAssistantVideoSeamlessLoop(video) {
  if (!video || video.dataset.loopEnhanced === "true") return;

  const trimSeconds = ASSISTANT_VIDEO_LOOP_TRIM_SEC;
  video.loop = false;
  video.dataset.loopEnhanced = "true";

  const restartLoop = () => {
    if (!Number.isFinite(video.duration) || video.duration <= trimSeconds) return;
    video.currentTime = 0;
    if (!voiceAssistantState.paused) {
      const playPromise = video.play();
      if (playPromise?.catch) playPromise.catch(() => {});
    }
  };

  video.addEventListener("timeupdate", () => {
    if (!Number.isFinite(video.duration) || video.duration <= trimSeconds) return;
    if (video.currentTime >= video.duration - trimSeconds) {
      restartLoop();
    }
  });

  video.addEventListener("ended", restartLoop);
}

function stopCurrentAudioPlayback() {
  if (voiceAssistantState.currentAudio) {
    voiceAssistantState.currentAudio.pause();
    voiceAssistantState.currentAudio.currentTime = 0;
    voiceAssistantState.currentAudio = null;
  }

  if (voiceAssistantState.currentAudioUrl) {
    URL.revokeObjectURL(voiceAssistantState.currentAudioUrl);
    voiceAssistantState.currentAudioUrl = null;
  }
}

async function speakWithEdgeTts(text, voiceId, handlers = {}, token = voiceNarrationToken) {
  if (!isActiveNarrationToken(token)) return;

  if (!voiceAssistantState.edgeTtsReady || !voiceAssistantState.edgeTtsInstance) {
    const ready = await initEdgeTtsEngine();
    if (!ready) throw new Error("Motor de voces latinas no disponible.");
  }

  if (!isActiveNarrationToken(token)) return;

  const tts = voiceAssistantState.edgeTtsInstance;
  await tts.synthesize(text, voiceId);

  if (!isActiveNarrationToken(token)) return;

  const audioData = tts.getAudioData();
  const blob = new Blob([audioData], { type: "audio/mpeg" });
  const url = URL.createObjectURL(blob);
  const audio = new Audio(url);

  if (!isActiveNarrationToken(token)) {
    URL.revokeObjectURL(url);
    return;
  }

  stopCurrentAudioPlayback();
  voiceAssistantState.currentAudio = audio;
  voiceAssistantState.currentAudioUrl = url;

  audio.onplay = () => {
    if (!isActiveNarrationToken(token)) {
      audio.pause();
      return;
    }
    voiceAssistantState.speaking = true;
    handlers.onStart?.();
    updateVoiceAssistantUi();
  };

  audio.onended = () => {
    if (!isActiveNarrationToken(token)) return;
    voiceAssistantState.speaking = false;
    stopCurrentAudioPlayback();
    handlers.onEnd?.();
    updateVoiceAssistantUi();
  };

  audio.onerror = () => {
    if (!isActiveNarrationToken(token)) return;
    voiceAssistantState.speaking = false;
    stopCurrentAudioPlayback();
    handlers.onError?.();
    updateVoiceAssistantUi();
  };

  try {
    await audio.play();
  } catch (error) {
    if (!isActiveNarrationToken(token)) {
      URL.revokeObjectURL(url);
      return;
    }
    voiceAssistantState.speaking = false;
    stopCurrentAudioPlayback();
    handlers.onError?.();
    updateVoiceAssistantUi();
    throw error;
  }
}

function speakWithLocalVoice(text, handlers = {}, voice = null, token = voiceNarrationToken) {
  if (!isActiveNarrationToken(token)) return;

  window.speechSynthesis.cancel();
  const selectedVoice = voice || getSpanishVoice();
  const utterance = createSpanishUtterance(text, selectedVoice);

  utterance.onstart = () => {
    if (!isActiveNarrationToken(token)) {
      window.speechSynthesis.cancel();
      return;
    }
    voiceAssistantState.speaking = true;
    handlers.onStart?.();
    updateVoiceAssistantUi();
  };

  utterance.onend = () => {
    if (!isActiveNarrationToken(token)) return;
    voiceAssistantState.speaking = false;
    voiceAssistantState.currentUtterance = null;
    handlers.onEnd?.();
    updateVoiceAssistantUi();
  };

  utterance.onerror = () => {
    if (!isActiveNarrationToken(token)) return;
    voiceAssistantState.speaking = false;
    voiceAssistantState.currentUtterance = null;
    handlers.onError?.();
    updateVoiceAssistantUi();
  };

  voiceAssistantState.currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

async function speakWithSelectedVoice(text, handlers = {}, token = voiceNarrationToken) {
  if (!isActiveNarrationToken(token)) return;

  const option = getVoicePreference();
  const canUseEdge = option.engine === "edge" && !voiceAssistantState.edgeTtsBlocked;

  if (canUseEdge) {
    try {
      await speakWithEdgeTts(text, option.id, handlers, token);
      return;
    } catch {
      if (!isActiveNarrationToken(token)) return;
      window.speechSynthesis.cancel();
      stopCurrentAudioPlayback();
      markEdgeTtsUnavailable();
    }
  }

  if (!isActiveNarrationToken(token)) return;

  const localVoice =
    option.engine === "local" && option.voice && !voiceAssistantState.edgeTtsBlocked
      ? option.voice
      : getFallbackLocalVoice();

  if (!localVoice) {
    showVoiceBubble("No pude activar la voz. Prueba otra opcion en el menu de voces.");
    handlers.onError?.();
    updateVoiceAssistantUi();
    return;
  }

  speakWithLocalVoice(text, handlers, localVoice, token);
}

function unlockVoiceAssistantPlayback() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      ctx.resume().catch(() => {});
    }
  } catch {
    // noop
  }

  syncAssistantAvatarMedia();

  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const unlock = new SpeechSynthesisUtterance(" ");
  unlock.volume = 0.01;
  unlock.rate = 10;
  window.speechSynthesis.speak(unlock);
}

function previewSpanishVoice(option = null) {
  const selected = option || getVoicePreference();
  invalidateNarrationPlayback();
  voiceAssistantState.speaking = false;
  speakWithSelectedVoice(getVoicePreviewText(selected), {}, voiceNarrationToken);
}

function appendVoiceMenuSection(menuList, title) {
  const heading = document.createElement("p");
  heading.className = "voice-assistant-menu-section";
  heading.textContent = title;
  menuList.appendChild(heading);
}

function appendVoiceMenuButton(menuList, option, selected) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "voice-assistant-menu-item";
  button.textContent = formatVoiceOptionLabel(option);

  const isActive =
    selected.engine === option.engine &&
    ((option.engine === "edge" && selected.id === option.id) ||
      (option.engine === "local" && selected.id === option.id));

  button.classList.toggle("is-active", isActive);
  button.addEventListener("click", () => {
    unlockVoiceAssistantPlayback();
    setVoicePreference(option);
    populateVoiceMenu();
    updateVoiceAssistantUi();
    closeVoiceMenu();
    showVoiceBubble(`Voz cambiada: ${formatVoiceOptionLabel(option)}`);
    previewSpanishVoice(option);
  });

  menuList.appendChild(button);
}

function populateVoiceMenu() {
  const menuList = document.querySelector("[data-voice-menu-list]");
  const badge = document.querySelector("[data-voice-badge]");
  if (!menuList) return;

  const selected = getVoicePreference();
  const latinLocalVoices = getMasculineLocalSpanishVoices().filter((voice) => isLatinLang(voice.lang));
  menuList.innerHTML = "";

  appendVoiceMenuSection(menuList, "Voces masculinas latinas");
  if (voiceAssistantState.edgeTtsReady || isEdgeBrowser()) {
    if (voiceAssistantState.edgeTtsBlocked) {
      const note = document.createElement("p");
      note.className = "voice-assistant-menu-note";
      note.textContent = "Voz latina temporalmente no disponible. Se usa la voz del navegador.";
      menuList.appendChild(note);
    }
    EDGE_LATIN_VOICES.forEach((voice) => {
      appendVoiceMenuButton(menuList, { engine: "edge", ...voice }, selected);
    });
  } else {
    const note = document.createElement("p");
    note.className = "voice-assistant-menu-note";
    note.textContent = "Cargando voces masculinas latinas... Si usas Chrome, abre el curso en Microsoft Edge.";
    menuList.appendChild(note);
    EDGE_LATIN_VOICES.forEach((voice) => {
      appendVoiceMenuButton(menuList, { engine: "edge", ...voice }, selected);
    });
  }

  if (latinLocalVoices.length) {
    appendVoiceMenuSection(menuList, "Voces masculinas del navegador");
    latinLocalVoices.forEach((voice) => {
      appendVoiceMenuButton(
        menuList,
        { engine: "local", voice, id: voice.voiceURI || voice.name },
        selected
      );
    });
  }

  if (!EDGE_LATIN_VOICES.length && !latinLocalVoices.length) {
    menuList.innerHTML = '<p class="voice-assistant-menu-empty">No hay voces masculinas latinas disponibles.</p>';
  }

  if (badge) badge.textContent = getVoiceRegionShort(selected);
}

function toggleVoiceMenu() {
  const menu = document.querySelector("[data-voice-menu]");
  if (!menu) return;

  const willOpen = menu.hidden;
  menu.hidden = !willOpen;
  menu.classList.toggle("is-open", willOpen);

  if (willOpen) populateVoiceMenu();
}

function closeVoiceMenu() {
  const menu = document.querySelector("[data-voice-menu]");
  if (!menu) return;
  menu.hidden = true;
  menu.classList.remove("is-open");
}

function getReadableNodeText(element) {
  if (!element) return "";
  return (element.dataset.typewriterText || element.textContent || "").replace(/\s+/g, " ").trim();
}

function isSkippableReadableText(text) {
  if (!text) return true;
  if (/^assets\//i.test(text)) return true;
  if (/\.(jpg|jpeg|png|svg|webp)$/i.test(text.trim())) return true;
  return false;
}

function extractReadableText(card) {
  if (!card) return "";

  const chunks = [];
  const title = card.querySelector("h1, h2, h3");
  const titleText = getReadableNodeText(title);
  if (titleText && !isSkippableReadableText(titleText)) chunks.push(titleText);

  card.querySelectorAll("p").forEach((paragraph) => {
    if (
      paragraph.closest(
        ".img-path-label, .voice-assistant, .placeholder-inner, .index-thumb-slot, .card-image-placeholder, .eval-help, .eval-hint-panel, .evaluation-toolbar, .gamified-eval-shell"
      )
    ) {
      return;
    }
    if (paragraph.classList.contains("placeholder-path")) return;
    const text = getReadableNodeText(paragraph);
    if (text && !isSkippableReadableText(text)) chunks.push(text);
  });

  card.querySelectorAll("li").forEach((item) => {
    const text = getReadableNodeText(item);
    if (text && !isSkippableReadableText(text)) chunks.push(text);
  });

  if (card.querySelector("table")) {
    chunks.push("Esta seccion incluye una tabla comparativa. Revisa los detalles en pantalla.");
  }

  const fullText = chunks.join(". ").replace(/\s+/g, " ").trim();
  if (fullText.length <= 1400) return fullText;
  return `${fullText.slice(0, 1390).trim()}... Puedes leer el resto en pantalla.`;
}

function isNarrationNodeSkippable(node) {
  if (!node) return true;
  if (
    node.closest(
      ".img-path-label, .voice-assistant, .placeholder-inner, .index-thumb-slot, .card-image-placeholder, .feedback, .quiz-option, .slot-reel, .wheel-option, .eval-help, .eval-hint-panel, .evaluation-toolbar, .gamified-eval-shell"
    )
  ) {
    return true;
  }
  if (node.classList.contains("placeholder-path")) return true;
  return false;
}

function pushNarrationItem(items, card, anchor, text) {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (!clean || isSkippableReadableText(clean)) return;
  items.push({ card, anchor: anchor || card, text: clean });
}

function buildNarrationQueue() {
  const items = [];

  getNarrationTargets().forEach((card) => {
    const cardItems = [];
    const title = card.querySelector("h1, h2, h3");
    pushNarrationItem(cardItems, card, title, getReadableNodeText(title));

    card.querySelectorAll("h3.prose-subtitle, h4, .activity-card h3").forEach((heading) => {
      if (isNarrationNodeSkippable(heading)) return;
      pushNarrationItem(cardItems, card, heading, getReadableNodeText(heading));
    });

    card.querySelectorAll("p").forEach((paragraph) => {
      if (isNarrationNodeSkippable(paragraph)) return;
      pushNarrationItem(cardItems, card, paragraph, getReadableNodeText(paragraph));
    });

    card.querySelectorAll("li").forEach((item) => {
      if (isNarrationNodeSkippable(item)) return;
      pushNarrationItem(cardItems, card, item, getReadableNodeText(item));
    });

    if (card.querySelector("table") && !cardItems.length) {
      pushNarrationItem(
        cardItems,
        card,
        card,
        "Esta seccion incluye una tabla comparativa. Revisa los detalles en pantalla."
      );
    }

    if (!cardItems.length) {
      pushNarrationItem(cardItems, card, card, extractReadableText(card));
    }

    items.push(...cardItems);
  });

  return items;
}

function getCurrentReadingPageIndex() {
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  return COURSE_READING_PAGES.findIndex((page) => page.href.toLowerCase() === current);
}

function continueReadingOnNextPage() {
  const pageIndex = getCurrentReadingPageIndex();
  if (pageIndex < 0 || pageIndex >= COURSE_READING_PAGES.length - 1) {
    voiceAssistantState.continuousReading = false;
    sessionStorage.removeItem(CONTINUOUS_READING_KEY);
    showVoiceBubble("Llegamos a la evaluacion final del curso.");
    return;
  }

  sessionStorage.setItem(CONTINUOUS_READING_KEY, "1");
  window.location.href = `./${COURSE_READING_PAGES[pageIndex + 1].href}`;
}

function findContinuousStartIndex() {
  const queue = buildNarrationQueue();
  const visibleCard = getMostVisibleNarrationTarget();
  if (!visibleCard) return 0;

  const index = queue.findIndex((item) => item.card === visibleCard);
  return index >= 0 ? index : 0;
}

function clearNarrationAnchorHighlight() {
  document.querySelectorAll(".is-narrating-paragraph").forEach((element) => {
    element.classList.remove("is-narrating-paragraph");
  });
}

function highlightNarrationAnchor(anchor) {
  clearNarrationAnchorHighlight();
  if (!anchor) return;
  if (anchor.matches?.(".grid > .card, .hero-card, .activity-card, .wheel-panel, .final-panel")) return;
  anchor.classList.add("is-narrating-paragraph");
}

function scrollToNarrationItem(item) {
  if (isDesktopPointer()) return;
  if (Date.now() < userScrollUntil) return;

  const target = item?.anchor || item?.card;
  if (!target) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "center",
  });
}

function truncateVoiceBubbleText(text) {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= 96) return clean;
  return `${clean.slice(0, 93).trim()}...`;
}

function speakNarrationQueueItem(index) {
  if (!voiceAssistantState.enabled || voiceAssistantState.paused) return;

  const item = voiceAssistantState.narrationQueue[index];
  if (!item) {
    continueReadingOnNextPage();
    return;
  }

  stopVoiceNarration();
  voiceAssistantState.narrationIndex = index;
  voiceAssistantState.currentNarrationItem = item;
  voiceAssistantState.currentCard = item.card;
  voiceAssistantState.userPinned = false;

  scrollToNarrationItem(item);
  moveAssistantNearCard(item.card);

  const token = voiceNarrationToken;
  speakWithSelectedVoice(
    item.text,
    guardNarrationHandlers(
      {
        onStart: () => {
          highlightVoiceCard(item.card);
          highlightNarrationAnchor(item.anchor);
          showVoiceBubble(truncateVoiceBubbleText(item.text));
          updateVoiceAssistantUi();
        },
        onEnd: () => {
          voiceAssistantState.lastFinishedCard = item.card;
          clearNarrationAnchorHighlight();
          updateVoiceAssistantUi();
          scheduleAdvanceContinuousNarration();
        },
        onError: () => {
          clearNarrationAnchorHighlight();
          updateVoiceAssistantUi();
          scheduleAdvanceContinuousNarration(320);
        },
      },
      token
    ),
    token
  );
}

function startContinuousNarration(startIndex = 0) {
  voiceAssistantState.narrationQueue = buildNarrationQueue();
  voiceAssistantState.continuousReading = true;
  sessionStorage.setItem(CONTINUOUS_READING_KEY, "1");

  if (!voiceAssistantState.narrationQueue.length) {
    continueReadingOnNextPage();
    return;
  }

  const safeIndex = Math.max(0, Math.min(startIndex, voiceAssistantState.narrationQueue.length - 1));
  speakNarrationQueueItem(safeIndex);
}

function advanceContinuousNarration() {
  if (!voiceAssistantState.enabled || voiceAssistantState.paused || !voiceAssistantState.continuousReading) {
    return;
  }

  const nextIndex = voiceAssistantState.narrationIndex + 1;
  if (nextIndex >= voiceAssistantState.narrationQueue.length) {
    continueReadingOnNextPage();
    return;
  }

  speakNarrationQueueItem(nextIndex);
}

function jumpContinuousNarrationToCard(card) {
  if (!card) return;
  if (!voiceAssistantState.narrationQueue.length) {
    voiceAssistantState.narrationQueue = buildNarrationQueue();
  }

  const index = voiceAssistantState.narrationQueue.findIndex((item) => item.card === card);
  voiceAssistantState.continuousReading = true;
  sessionStorage.setItem(CONTINUOUS_READING_KEY, "1");

  if (index >= 0) {
    speakNarrationQueueItem(index);
    return;
  }

  speakCard(card, { force: true });
}

function getNarrationTargets() {
  return Array.from(
    document.querySelectorAll(
      ".grid > .card, .hero-card, .hero-card.lesson-content, .activity-card, .wheel-panel, .final-panel, .videos-hub-header, .videos-player-shell"
    )
  ).filter((card) => !card.closest(".voice-assistant"));
}

function getNarrationTargetFromNode(node) {
  if (!node || typeof node.closest !== "function") return null;
  return node.closest(
    ".grid > .card, .hero-card, .hero-card.lesson-content, .activity-card, .wheel-panel, .final-panel, .videos-hub-header, .videos-player-shell"
  );
}

function getMostVisibleNarrationTarget() {
  const targets = getNarrationTargets();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const focusLine = viewportHeight * 0.4;
  let bestTarget = null;
  let bestScore = -Infinity;

  targets.forEach((target) => {
    const rect = target.getBoundingClientRect();
    if (rect.bottom < 24 || rect.top > viewportHeight - 24) return;

    const visibleTop = Math.max(rect.top, 0);
    const visibleBottom = Math.min(rect.bottom, viewportHeight);
    const visibleHeight = visibleBottom - visibleTop;
    if (visibleHeight <= 0) return;

    const visibilityRatio = visibleHeight / Math.max(rect.height, 1);
    const cardCenter = rect.top + rect.height / 2;
    const distanceFromFocus = Math.abs(cardCenter - focusLine);
    const score = visibilityRatio * 10000 - distanceFromFocus * 10;

    if (score > bestScore) {
      bestScore = score;
      bestTarget = target;
    }
  });

  return bestScore > 0 ? bestTarget : null;
}

function pinVoiceNarrationToCard(card) {
  voiceAssistantState.clickPinnedCard = card || null;
  window.clearTimeout(voiceAssistantState.clickPinTimer);
  if (!card) return;
  voiceAssistantState.clickPinTimer = window.setTimeout(() => {
    if (voiceAssistantState.clickPinnedCard === card) {
      voiceAssistantState.clickPinnedCard = null;
    }
  }, 2500);
}

function bindVoiceNarrationClicks() {
  if (window.__voiceNarrationClickBound) return;
  window.__voiceNarrationClickBound = true;

  document.addEventListener(
    "click",
    (event) => {
      if (!voiceAssistantState.enabled || voiceAssistantState.paused) return;
      if (event.target.closest(".voice-assistant, [data-voice-menu], [data-voice-open], [data-voice-mascot]")) {
        return;
      }
      if (event.target.closest("a, button, .nav-btn, .doc-link, input, select, textarea, label, .eval-help, .eval-help-btn, .eval-hint-panel")) {
        return;
      }

      const card = getNarrationTargetFromNode(event.target);
      if (!card) return;

      window.clearTimeout(voiceAssistantState.scrollTimer);
      voiceAssistantState.lastFinishedCard = null;
      pinVoiceNarrationToCard(card);
      jumpContinuousNarrationToCard(card);
    },
    true
  );
}

function getAssistantAvatarVideo() {
  return document.querySelector("[data-voice-avatar-source]");
}

function stopAssistantAvatarChromaLoop() {
  if (voiceAssistantState.avatarChromaRaf) {
    cancelAnimationFrame(voiceAssistantState.avatarChromaRaf);
    voiceAssistantState.avatarChromaRaf = 0;
  }
}

function isAssistantBackgroundPixel(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const saturation = max === 0 ? 0 : (max - min) / max;
  return luminance >= ASSISTANT_CHROMA_LUMINANCE && saturation <= 0.14;
}

function applyAssistantBackgroundKey(frame) {
  const data = frame.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const saturation = max === 0 ? 0 : (max - min) / max;

    if (isAssistantBackgroundPixel(r, g, b)) {
      data[i + 3] = 0;
      continue;
    }

    if (luminance >= ASSISTANT_CHROMA_LUMINANCE - ASSISTANT_CHROMA_SOFTNESS && saturation <= 0.18) {
      const edge = Math.min(1, (ASSISTANT_CHROMA_LUMINANCE - luminance) / ASSISTANT_CHROMA_SOFTNESS);
      data[i + 3] = Math.min(data[i + 3], Math.max(0, Math.floor(edge * 255)));
    }
  }

  return frame;
}

function initAssistantVideoTransparency(video) {
  if (!video || video.dataset.chromaReady === "true") return;

  const mascot = video.closest("[data-voice-mascot]");
  const root = video.closest("[data-voice-assistant]");
  if (!mascot || !root) return;

  video.classList.remove("voice-assistant-avatar");
  video.classList.add("voice-assistant-avatar-source");
  video.removeAttribute("data-voice-avatar");

  const canvas = document.createElement("canvas");
  canvas.className = "voice-assistant-avatar voice-assistant-avatar-canvas";
  canvas.dataset.voiceAvatar = "true";
  canvas.width = 480;
  canvas.height = 480;
  canvas.setAttribute("aria-label", "Asistente CEA SERVIAL");
  mascot.appendChild(canvas);

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  video.dataset.chromaReady = "true";
  root.classList.add("has-transparent-avatar");

  const render = () => {
    voiceAssistantState.avatarChromaRaf = requestAnimationFrame(render);

    if (!video.isConnected) {
      stopAssistantAvatarChromaLoop();
      return;
    }

    if (video.readyState < 2) return;

    const sourceWidth = video.videoWidth || 480;
    const sourceHeight = video.videoHeight || 480;
    const maxSide = 540;
    const scale = Math.min(1, maxSide / Math.max(sourceWidth, sourceHeight));
    const targetWidth = Math.max(1, Math.round(sourceWidth * scale));
    const targetHeight = Math.max(1, Math.round(sourceHeight * scale));

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    ctx.clearRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(video, 0, 0, targetWidth, targetHeight);
    const frame = ctx.getImageData(0, 0, targetWidth, targetHeight);
    ctx.putImageData(applyAssistantBackgroundKey(frame), 0, 0);
  };

  stopAssistantAvatarChromaLoop();
  render();
}

function syncAssistantAvatarMedia() {
  const video = getAssistantAvatarVideo();
  if (!video) return;

  if (voiceAssistantState.paused) {
    video.pause();
    return;
  }

  const playPromise = video.play();
  if (playPromise?.catch) {
    playPromise.catch(() => {
      /* autoplay puede requerir interaccion previa */
    });
  }
}

function updateVoiceAssistantUi() {
  const root = document.querySelector("[data-voice-assistant]");
  if (!root) return;

  const mascot = root.querySelector("[data-voice-mascot]");
  const avatar = root.querySelector("[data-voice-avatar]");

  root.classList.toggle("is-enabled", voiceAssistantState.enabled);
  root.classList.toggle("is-speaking", voiceAssistantState.speaking);
  root.classList.toggle("is-paused", voiceAssistantState.paused);
  root.classList.toggle("is-dragging", voiceAssistantState.dragging);

  if (mascot) {
    mascot.setAttribute("aria-pressed", voiceAssistantState.enabled ? "true" : "false");
    let label = "Asistente CEA SERVIAL. Arrastralo por la pantalla.";
    if (voiceAssistantState.enabled && voiceAssistantState.paused) label = "Lectura en pausa. Clic para reanudar.";
    else if (voiceAssistantState.enabled && voiceAssistantState.speaking) label = "Asistente leyendo esta seccion.";
    else if (voiceAssistantState.enabled) label = "Lectura activa. Clic para pausar o desactivar.";
    mascot.setAttribute("aria-label", label);
  }

  if (avatar) {
    const ariaLabel = voiceAssistantState.speaking ? "Asistente leyendo" : "Asistente CEA SERVIAL";
    if (avatar.tagName === "IMG") {
      avatar.setAttribute("alt", ariaLabel);
    } else {
      avatar.setAttribute("aria-label", ariaLabel);
    }
  }

  syncAssistantAvatarMedia();

  const badge = root.querySelector("[data-voice-badge]");
  if (badge) badge.textContent = getVoiceRegionShort(getVoicePreference());

  syncAssistantMenuButtonUi();
}

function syncAssistantMenuButtonUi() {
  const offLabel = "Activar asistente";
  const onLabel = "Desactivar asistente";
  const label = voiceAssistantState.enabled ? onLabel : offLabel;

  document.querySelectorAll("[data-voice-menu-toggle]").forEach((btn) => {
    btn.classList.toggle("is-active", voiceAssistantState.enabled);
    btn.setAttribute("aria-pressed", voiceAssistantState.enabled ? "true" : "false");
    btn.setAttribute("aria-label", label);
    const labelEl = btn.querySelector("[data-voice-menu-label]");
    const iconEl = btn.querySelector("[data-voice-menu-icon]");
    if (labelEl) labelEl.textContent = label;
    if (iconEl) iconEl.textContent = voiceAssistantState.enabled ? "⏸" : "▶";
  });
}

function initAssistantMenuButton() {
  if (!supportsVoiceAssistant()) return;

  document.querySelector("[data-voice-enable]")?.remove();

  const links = document.querySelector(".course-nav-links");
  if (!links) return;

  let btn = links.querySelector("[data-voice-menu-toggle]");
  if (!btn) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-pill nav-pill-assistant";
    btn.dataset.voiceMenuToggle = "true";
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML =
      '<span class="nav-assistant-play" data-voice-menu-icon aria-hidden="true">▶</span>' +
      '<span data-voice-menu-label>Activar asistente</span>';

    const finalLink = links.querySelector(".nav-pill-final");
    if (finalLink) links.insertBefore(btn, finalLink);
    else links.appendChild(btn);

    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      unlockVoiceAssistantPlayback();
      handleVoiceAssistantClick();
      if (isMobileNavViewport()) closeCourseNavPanels();
    });
  }

  syncAssistantMenuButtonUi();
}

function showVoiceBubble(message) {
  const bubble = document.querySelector("[data-voice-bubble]");
  if (!bubble || !message) return;

  bubble.textContent = message;
  bubble.hidden = false;
  bubble.classList.add("is-visible");

  window.clearTimeout(voiceAssistantState.bubbleTimer);
  voiceAssistantState.bubbleTimer = window.setTimeout(() => {
    bubble.classList.remove("is-visible");
    window.setTimeout(() => {
      bubble.hidden = true;
    }, 220);
  }, 3200);
}

function playAssistantChime(kind = "tap") {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = kind === "on" ? 740 : kind === "off" ? 420 : 560;
    gain.gain.value = 0.0001;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    const now = ctx.currentTime;
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (kind === "on" ? 0.18 : 0.12));
    osc.stop(now + 0.2);
    osc.onended = () => ctx.close();
  } catch {
    /* optional feedback */
  }
}

function clampVoiceAssistantPosition(left, top, root) {
  const width = root.offsetWidth || 260;
  const height = root.offsetHeight || 320;
  const maxLeft = Math.max(8, window.innerWidth - width - 8);
  const maxTop = Math.max(8, window.innerHeight - height - 8);
  return {
    left: Math.min(Math.max(8, left), maxLeft),
    top: Math.min(Math.max(8, top), maxTop)
  };
}

function applyVoiceAssistantPosition(root, left, top, persist = true) {
  const next = clampVoiceAssistantPosition(left, top, root);
  root.style.left = `${next.left}px`;
  root.style.top = `${next.top}px`;
  root.style.right = "auto";
  root.style.bottom = "auto";

  if (persist) {
    localStorage.setItem(VOICE_ASSISTANT_POSITION_KEY, JSON.stringify(next));
  }
}

function restoreVoiceAssistantPosition(root) {
  try {
    const saved = JSON.parse(localStorage.getItem(VOICE_ASSISTANT_POSITION_KEY) || "null");
    if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
      applyVoiceAssistantPosition(root, saved.left, saved.top, false);
      return;
    }
  } catch {
    /* ignore */
  }

  applyVoiceAssistantPosition(
    root,
    window.innerWidth - (root.offsetWidth || 260) - 20,
    window.innerHeight - (root.offsetHeight || 320) - 20,
    false
  );
}

function moveAssistantNearCard(card) {
  const root = document.querySelector("[data-voice-assistant]");
  if (!root || !card || voiceAssistantState.dragging || voiceAssistantState.userPinned) return;

  const cardRect = card.getBoundingClientRect();
  const rootW = root.offsetWidth || 260;
  const rootH = root.offsetHeight || 320;
  const gap = 14;
  let left = cardRect.right + gap;
  let flip = false;

  if (left + rootW > window.innerWidth - 12) {
    left = cardRect.left - rootW - gap;
    flip = true;
  }

  if (left < 12) {
    left = Math.max(12, (window.innerWidth - rootW) / 2);
    flip = cardRect.left + cardRect.width / 2 < window.innerWidth / 2;
  }

  let top = cardRect.top + cardRect.height * 0.28 - rootH * 0.52;
  top = Math.min(Math.max(12, top), window.innerHeight - rootH - 12);

  root.classList.toggle("is-flip", flip);
  root.classList.add("is-walking");
  applyVoiceAssistantPosition(root, left, top, false);
  window.setTimeout(() => root.classList.remove("is-walking"), 750);
}

function bindVoiceAssistantDrag(root) {
  const mascot = root.querySelector("[data-voice-mascot]");
  if (!mascot) return;

  const onPointerDown = (event) => {
    if (event.button !== 0) return;

    voiceAssistantState.dragging = true;
    voiceAssistantState.dragMoved = false;
    const rect = root.getBoundingClientRect();
    voiceAssistantState.dragOffsetX = event.clientX - rect.left;
    voiceAssistantState.dragOffsetY = event.clientY - rect.top;
    mascot.setPointerCapture(event.pointerId);
    root.classList.add("is-dragging");
    event.preventDefault();
  };

  const onPointerMove = (event) => {
    if (!voiceAssistantState.dragging) return;

    const nextLeft = event.clientX - voiceAssistantState.dragOffsetX;
    const nextTop = event.clientY - voiceAssistantState.dragOffsetY;

    if (Math.abs(nextLeft - root.offsetLeft) > 4 || Math.abs(nextTop - root.offsetTop) > 4) {
      voiceAssistantState.dragMoved = true;
    }

    applyVoiceAssistantPosition(root, nextLeft, nextTop, false);
  };

  const onPointerUp = (event) => {
    if (!voiceAssistantState.dragging) return;

    voiceAssistantState.dragging = false;
    root.classList.remove("is-dragging");
    mascot.releasePointerCapture(event.pointerId);
    if (voiceAssistantState.dragMoved) voiceAssistantState.userPinned = true;
    applyVoiceAssistantPosition(root, root.offsetLeft, root.offsetTop, true);
    updateVoiceAssistantUi();
  };

  mascot.addEventListener("pointerdown", onPointerDown);
  mascot.addEventListener("pointermove", onPointerMove);
  mascot.addEventListener("pointerup", onPointerUp);
  mascot.addEventListener("pointercancel", onPointerUp);

  window.addEventListener("resize", () => {
    applyVoiceAssistantPosition(root, root.offsetLeft, root.offsetTop, true);
  });
}

function handleVoiceAssistantClick() {
  unlockVoiceAssistantPlayback();

  setVoiceAssistantEnabled(!voiceAssistantState.enabled);

  if (voiceAssistantState.enabled) {
    showVoiceBubble("Te leo el curso completo, parrafo a parrafo, hasta la evaluacion.");
    playAssistantChime("on");
  } else {
    showVoiceBubble("Descanso un momento. Clic cuando quieras volver.");
    playAssistantChime("off");
  }
}

function highlightVoiceCard(card) {
  document.querySelectorAll(".is-narrating").forEach((element) => element.classList.remove("is-narrating"));
  if (card) card.classList.add("is-narrating");
}

function stopVoiceNarration() {
  invalidateNarrationPlayback();
  voiceAssistantState.speaking = false;
  voiceAssistantState.currentNarrationItem = null;
  highlightVoiceCard(null);
  clearNarrationAnchorHighlight();
  updateVoiceAssistantUi();
}

function speakCard(card, { force = false } = {}) {
  if (!voiceAssistantState.enabled || voiceAssistantState.paused || !card) return;
  if (isEvaluationNarrationBlocked(card)) return;
  if (voiceAssistantState.continuousReading) {
    jumpContinuousNarrationToCard(card);
    return;
  }
  if (voiceAssistantState.currentCard === card && voiceAssistantState.speaking) return;
  if (!force && voiceAssistantState.lastFinishedCard === card) return;

  const text = extractReadableText(card);
  if (!text) return;

  stopVoiceNarration();
  voiceAssistantState.currentCard = card;
  if (!force) voiceAssistantState.userPinned = false;
  else voiceAssistantState.userPinned = true;
  moveAssistantNearCard(card);

  const token = voiceNarrationToken;
  speakWithSelectedVoice(
    text,
    guardNarrationHandlers(
      {
        onStart: () => {
          highlightVoiceCard(card);
          const title = card.querySelector("h1, h2, h3");
          const titleText = getReadableNodeText(title);
          if (titleText) showVoiceBubble(titleText);
          updateVoiceAssistantUi();
        },
        onEnd: () => {
          voiceAssistantState.lastFinishedCard = card;
          if (voiceAssistantState.clickPinnedCard === card) {
            pinVoiceNarrationToCard(null);
          }
          updateVoiceAssistantUi();
        },
        onError: () => {
          updateVoiceAssistantUi();
        },
      },
      token
    ),
    token
  );
}

function scheduleVoiceNarrationCheck() {
  if (!voiceAssistantState.enabled || voiceAssistantState.paused || voiceAssistantState.continuousReading) return;
  window.clearTimeout(voiceAssistantState.scrollTimer);
  voiceAssistantState.scrollTimer = window.setTimeout(() => {
    if (voiceAssistantState.clickPinnedCard) {
      speakCard(voiceAssistantState.clickPinnedCard, { force: true });
      return;
    }

    const target = getMostVisibleNarrationTarget();
    if (target !== voiceAssistantState.lastFinishedCard) {
      voiceAssistantState.currentCard = null;
    }
    if (target) speakCard(target);
  }, 450);
}

function setVoiceAssistantEnabled(enabled) {
  voiceAssistantState.enabled = enabled;
  voiceAssistantState.paused = false;
  localStorage.setItem(VOICE_ASSISTANT_KEY, enabled ? "1" : "0");

  if (!enabled) {
    stopVoiceNarration();
    voiceAssistantState.currentCard = null;
    voiceAssistantState.lastFinishedCard = null;
    voiceAssistantState.userPinned = false;
    voiceAssistantState.continuousReading = false;
    voiceAssistantState.narrationQueue = [];
    voiceAssistantState.narrationIndex = 0;
    sessionStorage.removeItem(CONTINUOUS_READING_KEY);
  } else {
    voiceAssistantState.lastFinishedCard = null;
    startContinuousNarration(findContinuousStartIndex());
  }

  updateVoiceAssistantUi();
}

function toggleVoiceAssistantPause() {
  if (!voiceAssistantState.enabled) return;

  if (voiceAssistantState.paused) {
    voiceAssistantState.paused = false;
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    if (voiceAssistantState.currentAudio?.paused) voiceAssistantState.currentAudio.play();
    if (voiceAssistantState.continuousReading) {
      speakNarrationQueueItem(voiceAssistantState.narrationIndex);
    } else {
      scheduleVoiceNarrationCheck();
    }
  } else {
    voiceAssistantState.paused = true;
    if (voiceAssistantState.speaking) window.speechSynthesis.pause();
    if (voiceAssistantState.currentAudio && !voiceAssistantState.currentAudio.paused) {
      voiceAssistantState.currentAudio.pause();
    }
  }

  updateVoiceAssistantUi();
}

function buildVoiceAssistantUi() {
  if (document.querySelector("[data-voice-assistant]")) return;

  const root = document.createElement("aside");
  root.className = "voice-assistant has-video-avatar";
  root.dataset.voiceAssistant = "true";
  root.innerHTML = `
    <div class="voice-assistant-bubble" data-voice-bubble hidden aria-live="polite"></div>
    <div class="voice-assistant-menu" data-voice-menu hidden>
      <p class="voice-assistant-menu-title">Voz masculina latina</p>
      <div class="voice-assistant-menu-list" data-voice-menu-list></div>
    </div>
    <button type="button" class="voice-assistant-voice-btn" data-voice-open aria-label="Cambiar voz del asistente">
      <span data-voice-badge>AUTO</span>
    </button>
    <button type="button" class="voice-assistant-mascot" data-voice-mascot>
      <video
        class="voice-assistant-avatar-source"
        data-voice-avatar-source
        data-voice-media="video"
        poster="${ASSISTANT_AVATAR_POSTER}"
        width="240"
        height="240"
        muted
        playsinline
        preload="auto"
        aria-hidden="true"
        src="${ASSISTANT_AVATAR_VIDEO}"
      ></video>
    </button>
  `;

  document.body.appendChild(root);
  restoreVoiceAssistantPosition(root);
  bindVoiceAssistantDrag(root);

  const avatarVideo = root.querySelector("[data-voice-avatar-source]");
  setupAssistantVideoSeamlessLoop(avatarVideo);
  const enableTransparentAvatar = () => {
    if (!avatarVideo || avatarVideo.dataset.chromaReady === "true") return;
    initAssistantVideoTransparency(avatarVideo);
    updateVoiceAssistantUi();
  };

  avatarVideo?.addEventListener("loadeddata", enableTransparentAvatar, { once: true });
  if (avatarVideo?.readyState >= 2) enableTransparentAvatar();

  avatarVideo?.addEventListener("error", () => {
    if (!avatarVideo) return;
    stopAssistantAvatarChromaLoop();
    root.querySelector(".voice-assistant-avatar-canvas")?.remove();
    const fallback = document.createElement("img");
    fallback.src = ASSISTANT_AVATAR_POSTER;
    fallback.alt = "Asistente CEA SERVIAL";
    fallback.className = "voice-assistant-avatar";
    fallback.dataset.voiceAvatar = "true";
    fallback.width = 240;
    fallback.height = 240;
    avatarVideo.replaceWith(fallback);
    root.classList.remove("has-video-avatar", "has-transparent-avatar");
    updateVoiceAssistantUi();
  });

  const mascot = root.querySelector("[data-voice-mascot]");
  const voiceOpen = root.querySelector("[data-voice-open]");
  let clickTimer = null;

  voiceOpen?.addEventListener("click", (event) => {
    event.stopPropagation();
    unlockVoiceAssistantPlayback();
    toggleVoiceMenu();
  });

  mascot?.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    toggleVoiceMenu();
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-voice-menu], [data-voice-open]")) return;
    closeVoiceMenu();
  });

  mascot?.addEventListener("click", () => {
    if (voiceAssistantState.dragMoved) {
      voiceAssistantState.dragMoved = false;
      return;
    }

    window.clearTimeout(clickTimer);
    clickTimer = window.setTimeout(() => {
      handleVoiceAssistantClick();
    }, 260);
  });

  mascot?.addEventListener("dblclick", (event) => {
    event.preventDefault();
    window.clearTimeout(clickTimer);
    if (!voiceAssistantState.enabled) return;
    toggleVoiceAssistantPause();
    showVoiceBubble(voiceAssistantState.paused ? "Lectura en pausa." : "Continuo leyendo contigo.");
    playAssistantChime("tap");
  });

  if (!localStorage.getItem("servial-voice-assistant-intro")) {
    localStorage.setItem("servial-voice-assistant-intro", "1");
    window.setTimeout(() => {
      showVoiceBubble("Guía SERVIAL: haz clic para activar la lectura.");
    }, 900);
  }

  updateVoiceAssistantUi();
}

function initVoiceAssistant() {
  if (!supportsVoiceAssistant()) return;

  buildVoiceAssistantUi();
  initAssistantMenuButton();
  bindVoiceNarrationClicks();
  voiceAssistantState.enabled = localStorage.getItem(VOICE_ASSISTANT_KEY) === "1";

  migrateVoicePreferenceIfNeeded();

  if (!localStorage.getItem(VOICE_ASSISTANT_VOICE_KEY)) {
    setVoicePreference(getDefaultVoicePreference());
  }

  updateVoiceAssistantUi();
  initEdgeTtsEngine().then(async (ready) => {
    const edgeWorks = ready ? await probeEdgeTtsAvailability() : false;

    if (!edgeWorks) {
      const localVoice = getFallbackLocalVoice();
      if (localVoice && getVoicePreference().engine === "edge") {
        setVoicePreference({
          engine: "local",
          voice: localVoice,
          id: localVoice.voiceURI || localVoice.name,
        });
        notifyEdgeTtsFallbackOnce();
      }
    }

    populateVoiceMenu();
    updateVoiceAssistantUi();

    if (voiceAssistantState.enabled && voiceAssistantState.continuousReading) {
      window.setTimeout(() => {
        if (voiceAssistantState.enabled && !voiceAssistantState.speaking) {
          speakNarrationQueueItem(voiceAssistantState.narrationIndex || 0);
        }
      }, 500);
    }
  });

  const loadVoices = () => {
    const voices = window.speechSynthesis.getVoices();
    voiceAssistantState.voicesReady = voices.length > 0;
    if (voiceAssistantState.voicesReady) {
      populateVoiceMenu();
      updateVoiceAssistantUi();
    }
  };

  const unlockVoices = () => {
    const unlock = new SpeechSynthesisUtterance("");
    unlock.volume = 0;
    unlock.rate = 10;
    window.speechSynthesis.speak(unlock);
    window.speechSynthesis.cancel();
    loadVoices();
  };

  loadVoices();
  unlockVoices();
  window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
  window.setTimeout(loadVoices, 350);
  window.setTimeout(loadVoices, 1200);

  window.addEventListener(
    "scroll",
    () => {
      scheduleVoiceNarrationCheck();
    },
    { passive: true }
  );

  window.addEventListener("beforeunload", stopVoiceNarration);

  if (sessionStorage.getItem(CONTINUOUS_READING_KEY) === "1" && voiceAssistantState.enabled) {
    window.setTimeout(() => startContinuousNarration(0), 900);
  } else if (voiceAssistantState.enabled) {
    window.setTimeout(() => startContinuousNarration(findContinuousStartIndex()), 700);
  }
}

const FOOTER_WHATSAPP_E164 = "573213039595";
const FOOTER_WHATSAPP_DISPLAY = "+57 321 303 9595";
const FOOTER_COURSE_COPY = "CEA SERVIAL COLOMBIA - Transporte de Mercancías Peligrosas";
const FOOTER_WHATSAPP_SVG =
  '<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.883 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>';

function isFooterWhatsAppMobileViewport() {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  const mobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const narrowTouch =
    window.matchMedia("(max-width: 820px)").matches && window.matchMedia("(pointer: coarse)").matches;
  return mobileUa || narrowTouch;
}

function getFooterWhatsAppHref() {
  if (isFooterWhatsAppMobileViewport()) {
    return `https://wa.me/${FOOTER_WHATSAPP_E164}`;
  }
  return `https://web.whatsapp.com/send?phone=${FOOTER_WHATSAPP_E164}`;
}

function syncFooterWhatsAppLinks() {
  const href = getFooterWhatsAppHref();
  document.querySelectorAll(".footer-whatsapp").forEach((link) => {
    if (link.getAttribute("href") !== href) link.setAttribute("href", href);
  });
}

let footerWhatsAppResizeBound = false;

function enhanceFooter() {
  document.querySelectorAll(".footer-nav").forEach((footer) => {
    footer.querySelectorAll(".footer-developer, .footer-contact").forEach((el) => el.remove());

    let copy = footer.querySelector(".footer-copy");
    if (!copy) {
      copy = document.createElement("p");
      copy.className = "footer-copy";
      footer.appendChild(copy);
    }
    copy.textContent = FOOTER_COURSE_COPY;

    let meta = footer.querySelector("[data-footer-meta]");
    if (!meta) {
      meta = document.createElement("div");
      meta.className = "footer-meta";
      meta.dataset.footerMeta = "true";
      footer.appendChild(meta);
    }
    meta.replaceChildren();

    const address = document.createElement("p");
    address.className = "footer-address";
    address.textContent =
      "Calle 37B # 19A-65 Barrio Jordan, Frente a la Secretaría de Movilidad VILLAVICENCIO";

    const whatsapp = document.createElement("a");
    whatsapp.className = "footer-whatsapp";
    whatsapp.href = getFooterWhatsAppHref();
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
    whatsapp.setAttribute("aria-label", `Contactar por WhatsApp ${FOOTER_WHATSAPP_DISPLAY}`);
    whatsapp.innerHTML = `<span class="footer-whatsapp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" role="img" focusable="false">${FOOTER_WHATSAPP_SVG}</svg></span><span class="footer-whatsapp-label">WhatsApp ${FOOTER_WHATSAPP_DISPLAY}</span>`;

    meta.append(address, whatsapp);
  });

  syncFooterWhatsAppLinks();

  if (!footerWhatsAppResizeBound) {
    footerWhatsAppResizeBound = true;
    window.addEventListener("resize", syncFooterWhatsAppLinks, { passive: true });
  }
}

function enhanceBrand() {
  const topbar = document.querySelector(".topbar");
  const brand = document.querySelector(".brand");
  if (!brand || brand.dataset.enhanced === "true") return;

  if (!brand.querySelector(".brand-copy")) {
    const copy = document.createElement("div");
    copy.className = "brand-copy";
    copy.innerHTML =
      "<strong>CEA SERVIAL COLOMBIA</strong><small>Transporte de Mercancías Peligrosas</small>";
    brand.appendChild(copy);
  }

  const row = topbar?.querySelector(".topbar-row");
  let headline = topbar?.querySelector(".topbar-headline");
  if (!headline && topbar) {
    headline = document.createElement("div");
    headline.className = "topbar-headline";
    headline.innerHTML = '<p class="topbar-headline-text">Aula Virtual</p>';
    if (row) row.insertBefore(headline, row.querySelector(".mobile-nav-toggle"));
    else {
      const nav = topbar.querySelector(".module-nav, .course-nav");
      if (nav) topbar.insertBefore(headline, nav);
      else topbar.appendChild(headline);
    }
  }

  if (headline && !brand.contains(headline)) {
    brand.appendChild(headline);
  }

  brand.dataset.enhanced = "true";
}

function enhanceClassHero() {
  const pageType = String(document.body?.dataset?.pageType || "");
  if (!CLASS_KEYS.includes(pageType)) return;
  const heroCard = document.querySelector(".hero .hero-card");
  if (!heroCard || heroCard.dataset.enhancedHero === "1") return;

  heroCard.dataset.enhancedHero = "1";
  heroCard.classList.add("class-hero-card");

  if (!heroCard.querySelector(".class-hero-mark")) {
    const mark = document.createElement("span");
    mark.className = "class-hero-mark";
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = String(pageType).padStart(2, "0");
    heroCard.appendChild(mark);
  }
}

function enhanceTopbarSideArt(topbar) {
  if (!topbar || topbar.querySelector(".topbar-side-art")) return;
  const left = document.createElement("div");
  left.className = "topbar-side-art topbar-side-art--left";
  left.setAttribute("aria-hidden", "true");
  left.innerHTML = '<img src="./assets/IZQUIERDA.WEBP" alt="" decoding="async" loading="lazy">';
  const right = document.createElement("div");
  right.className = "topbar-side-art topbar-side-art--right";
  right.setAttribute("aria-hidden", "true");
  right.innerHTML = '<img src="./assets/DERECHA.WEBP" alt="" decoding="async" loading="lazy">';
  topbar.insertBefore(left, topbar.firstChild);
  topbar.appendChild(right);
}

function enhanceTopbar() {
  const topbar = document.querySelector(".topbar");
  if (!topbar || topbar.dataset.enhancedTopbar === "true") return;
  enhanceTopbarSideArt(topbar);
  const progress = document.createElement("div");
  progress.className = "topbar-progress";
  progress.setAttribute("aria-hidden", "true");
  progress.innerHTML = '<span class="topbar-progress-fill" data-topbar-progress-fill></span>';
  topbar.appendChild(progress);
  topbar.dataset.enhancedTopbar = "true";
  window.addEventListener(
    "scroll",
    () => {
      topbar.classList.toggle("is-scrolled", window.scrollY > 8);
    },
    { passive: true }
  );
}

function updateTopbarProgress() {
  const fill = document.querySelector("[data-topbar-progress-fill]");
  if (!fill) return;
  const summary = getProgressSummary();
  const percent = summary.total ? Math.round((summary.approved / summary.total) * 100) : 0;
  fill.style.width = `${percent}%`;
}

function closeNavDropdowns(exceptDropdown = null) {
  document.querySelectorAll(".nav-module-dropdown, .nav-dropdown").forEach((dropdown) => {
    if (dropdown === exceptDropdown) return;
    dropdown.classList.remove("is-open");
    if (dropdown.tagName === "DETAILS") {
      dropdown.open = false;
      return;
    }
    const toggle = dropdown.querySelector(".nav-dropdown-toggle");
    const panel = dropdown.querySelector(".nav-dropdown-panel");
    if (toggle && toggle.tagName === "BUTTON") toggle.setAttribute("aria-expanded", "false");
    if (panel) panel.hidden = true;
  });
}

function closeMobileNav() {
  document.querySelector(".course-nav")?.classList.remove("is-mobile-open");
  document.body.classList.remove("course-menu-open");
  document.body.style.overflow = "";
  const mobileToggle = document.querySelector(".nav-mobile-toggle");
  if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "false");
}

function closeCourseNavPanels() {
  closeNavDropdowns();
  closeMobileNav();
  document.querySelector(".course-nav")?.classList.remove("is-mobile-open");
  document.body.classList.remove("course-menu-open");
  document.body.style.overflow = "";
  document.querySelector(".mobile-nav-toggle")?.setAttribute("aria-expanded", "false");
  document.querySelector(".nav-mobile-toggle")?.setAttribute("aria-expanded", "false");
}

function isMobileNavViewport() {
  return window.matchMedia("(max-width: 980px)").matches;
}

function initCourseNavigation() {
  const nav = document.querySelector(".module-nav");
  if (!nav || nav.dataset.enhanced === "true") return;

  if (nav.dataset.navBuilt === "true") {
    wirePrebuiltCourseNav(nav);
    refreshNavLockStates();
    return;
  }

  const links = Array.from(nav.querySelectorAll("a"));
  const homeLink = links.find((link) => /index\.html$/i.test(link.getAttribute("href") || ""));
  const videosLink = links.find((link) => /(videos|galeria-videos)\.html$/i.test(link.getAttribute("href") || ""));
  const finalLink = links.find((link) => /evaluacion-final\.html$/i.test(link.getAttribute("href") || ""));
  const classLinks = links
    .filter((link) => /clase\d+\.html$/i.test(link.getAttribute("href") || ""))
    .sort((a, b) => {
      const aNum = Number((a.getAttribute("href") || "").match(/clase(\d+)/i)?.[1] || 0);
      const bNum = Number((b.getAttribute("href") || "").match(/clase(\d+)/i)?.[1] || 0);
      return aNum - bNum;
    });

  if (!homeLink || !classLinks.length) return;

  nav.innerHTML = "";
  nav.classList.add("course-nav");
  nav.dataset.enhanced = "true";

  const shell = document.createElement("div");
  shell.className = "course-nav-shell";

  const linksWrap = document.createElement("div");
  linksWrap.className = "course-nav-links";

  const home = document.createElement("a");
  home.className = "nav-pill nav-pill-home";
  home.href = homeLink.getAttribute("href") || "./index.html";
  home.textContent = "Inicio";
  linksWrap.appendChild(home);

  const dropdown = document.createElement("div");
  dropdown.className = "nav-dropdown";
  const dropdownToggle = document.createElement("button");
  dropdownToggle.type = "button";
  dropdownToggle.className = "nav-dropdown-toggle";
  dropdownToggle.setAttribute("aria-expanded", "false");
  dropdownToggle.setAttribute("aria-haspopup", "true");
  dropdownToggle.innerHTML = 'Modulos <span class="nav-caret" aria-hidden="true">▾</span>';

  const dropdownPanel = document.createElement("div");
  dropdownPanel.className = "nav-dropdown-panel";
  dropdownPanel.hidden = true;
  dropdownPanel.innerHTML = `<p class="nav-dropdown-heading">${classLinks.length} modulos del curso</p>`;

  const classGrid = document.createElement("div");
  classGrid.className = "nav-class-grid";
  classLinks.forEach((link) => {
    const item = document.createElement("a");
    const href = link.getAttribute("href") || "#";
    const classNumber = href.match(/clase(\d+)/i)?.[1] || "";
    item.href = href;
    item.textContent = classNumber.padStart(2, "0");
    item.setAttribute("aria-label", link.textContent.trim() || `Modulo ${classNumber}`);
    if (!isClassAccessible(classNumber)) item.classList.add("is-locked");
    classGrid.appendChild(item);
  });

  dropdownPanel.appendChild(classGrid);
  dropdown.append(dropdownToggle, dropdownPanel);
  linksWrap.appendChild(dropdown);

  if (videosLink) {
    const videos = document.createElement("a");
    videos.className = "nav-pill nav-pill-media";
    videos.href = videosLink.getAttribute("href") || "./galeria-videos.html";
    videos.textContent = "Videos";
    linksWrap.appendChild(videos);
  }

  if (finalLink) {
    const finalLinkEl = document.createElement("a");
    finalLinkEl.className = "nav-pill nav-pill-final";
    finalLinkEl.href = finalLink.getAttribute("href") || "./evaluacion-final.html";
    finalLinkEl.textContent = "Evaluacion";
    if (!allClassesApproved()) finalLinkEl.classList.add("is-locked");
    linksWrap.appendChild(finalLinkEl);
  }

  const mobileToggle = document.createElement("button");
  mobileToggle.type = "button";
  mobileToggle.className = "nav-mobile-toggle";
  mobileToggle.setAttribute("aria-expanded", "false");
  mobileToggle.setAttribute("aria-label", "Abrir menu de navegacion");
  mobileToggle.innerHTML = "<span></span><span></span><span></span>";

  shell.append(linksWrap, mobileToggle);
  nav.appendChild(shell);

  dropdownToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    if (isMobileNavViewport() && nav.classList.contains("is-mobile-open")) return;
    const willOpen = !dropdown.classList.contains("is-open");
    closeNavDropdowns(willOpen ? dropdown : null);
    if (willOpen) {
      dropdown.classList.add("is-open");
      dropdownToggle.setAttribute("aria-expanded", "true");
      dropdownPanel.hidden = false;
    }
  });

  mobileToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = !nav.classList.contains("is-mobile-open");
    if (willOpen) {
      closeNavDropdowns();
      nav.classList.add("is-mobile-open");
      mobileToggle.setAttribute("aria-expanded", "true");
      if (isMobileNavViewport()) {
        dropdown.classList.add("is-open");
        dropdownToggle.setAttribute("aria-expanded", "true");
        dropdownPanel.hidden = false;
      }
    } else {
      closeCourseNavPanels();
    }
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest(".course-nav")) return;
    closeCourseNavPanels();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCourseNavPanels();
  });

  linksWrap.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (isMobileNavViewport()) closeCourseNavPanels();
    });
  });
}

function refreshNavLockStates() {
  document.querySelectorAll(".nav-lesson-list a, .nav-class-grid a, .module-lesson-link").forEach((anchor) => {
    const classKey = classKeyFromHref(anchor.getAttribute("href") || "");
    if (!classKey) return;
    anchor.classList.toggle("is-locked", !isClassAccessible(classKey));
  });
  const finalNav = document.querySelector(".nav-pill-final");
  if (finalNav) finalNav.classList.toggle("is-locked", !allClassesApproved());
}

function wirePrebuiltCourseNav(nav) {
  if (nav.dataset.enhanced === "true") return;
  nav.dataset.enhanced = "true";

  const dropdowns = nav.querySelectorAll(".nav-module-dropdown");

  dropdowns.forEach((dropdown) => {
    if (dropdown.tagName === "DETAILS") {
      dropdown.addEventListener("toggle", () => {
        if (!dropdown.open) {
          dropdown.classList.remove("is-open");
          return;
        }
        const panel = dropdown.querySelector(".nav-dropdown-panel");
        if (panel) {
          panel.hidden = false;
          panel.removeAttribute("hidden");
        }
        dropdowns.forEach((other) => {
          if (other !== dropdown && other.tagName === "DETAILS") {
            other.open = false;
            other.classList.remove("is-open");
          }
        });
        dropdown.classList.add("is-open");
      });
      return;
    }

    const toggle = dropdown.querySelector(".nav-dropdown-toggle");
    const panel = dropdown.querySelector(".nav-dropdown-panel");
    if (!toggle || !panel) return;
    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (isMobileNavViewport() && nav.classList.contains("is-mobile-open")) return;
      const willOpen = !dropdown.classList.contains("is-open");
      closeNavDropdowns(willOpen ? dropdown : null);
      if (willOpen) {
        dropdown.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });

  const toggleMobileMenu = (event) => {
    event?.preventDefault();
    event?.stopPropagation();
    const willOpen = !nav.classList.contains("is-mobile-open");
    if (willOpen) {
      closeNavDropdowns();
      nav.classList.add("is-mobile-open");
      document.body.classList.add("course-menu-open");
      document.body.style.overflow = "hidden";
      document.querySelector(".mobile-nav-toggle")?.setAttribute("aria-expanded", "true");
      nav.querySelector(".nav-mobile-toggle")?.setAttribute("aria-expanded", "true");
    } else {
      closeCourseNavPanels();
    }
  };

  document.querySelector(".mobile-nav-toggle")?.addEventListener("click", toggleMobileMenu);
  nav.querySelector(".nav-mobile-toggle")?.addEventListener("click", toggleMobileMenu);

  if (!nav.dataset.outsideCloseBound) {
    nav.dataset.outsideCloseBound = "true";
    document.addEventListener("click", (event) => {
      if (document.body.classList.contains("course-menu-open")) {
        if (event.target.closest(".course-nav-links")) return;
        if (event.target.closest(".mobile-nav-toggle")) return;
        closeCourseNavPanels();
        return;
      }
      if (event.target.closest(".course-nav")) return;
      closeCourseNavPanels();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeCourseNavPanels();
    });
  }

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (isMobileNavViewport()) closeCourseNavPanels();
    });
  });
}

const VIDEO_PLAYLIST_URL = "https://www.youtube.com/playlist?list=PLLV790IEIHknSGVz0sOcgjUpnwxP6myUL";

const VIDEO_CATEGORIES = {
  all: { label: "Todos", icon: "&#127909;" },
  rcp: { label: "RCP", icon: "&#10084;" },
  via_aerea: { label: "Via aerea", icon: "&#128168;" },
  trauma: { label: "Trauma", icon: "&#128657;" },
  neuro: { label: "Neurologico", icon: "&#129504;" },
  emergencia: { label: "Emergencias", icon: "&#9888;" },
  resumen: { label: "Resumenes", icon: "&#128218;" }
};

const VIDEO_LIBRARY = [
  {
    "id": "Acu1leumxmg",
    "title": "REANIMACIÓN CARDIOPULMONAR BÁSICA, ¿Cómo y cuándo hacerla? - Transporte de Mercancias Peligrosas #01",
    "description": "RCP basica: reconocimiento del paro y secuencia de reanimacion cardiopulmonar.",
    "category": "rcp"
  },
  {
    "id": "Jhod-jtfXSg",
    "title": "SHOCK ANAFILÁCTICO, ¿Qué es? ¿Qué pasa en el cuerpo? ¿Cómo actuar? - Transporte de Mercancias Peligrosas #02",
    "description": "Shock anafilactico: que ocurre en el cuerpo y como actuar de inmediato.",
    "category": "emergencia"
  },
  {
    "id": "hj1Mw_S8-VA",
    "title": "AHOGAMIENTO, ¿Qué pasa en el cuerpo? ¿Cómo actuar? - Transporte de Mercancias Peligrosas #03",
    "description": "Ahogamiento: valoracion de la escena y primeros auxilios en via aerea.",
    "category": "via_aerea"
  },
  {
    "id": "IR_TkoO8jdU",
    "title": "ATRAGANTAMIENTO, ¿Qué pasa en el cuerpo? ¿Cómo actuar? - Maniobra de Heimlich - Transporte de Mercancias Peligrosas #4",
    "description": "Atragantamiento y maniobra de Heimlich para desobstruir la via aerea.",
    "category": "via_aerea"
  },
  {
    "id": "2HSu9gwrqwQ",
    "title": "ATAQUE DE PÁNICO, ¿Cómo actuar? - Transporte de Mercancias Peligrosas #05",
    "description": "Ataque de panico: como reconocer la crisis y acompaniar a la persona.",
    "category": "neuro"
  },
  {
    "id": "CJGY3vn11h8",
    "title": "DESVANECIMIENTO O DESMAYO, ¿Qué pasa en el cuerpo? ¿Cómo actuar? - Transporte de Mercancias Peligrosas #06",
    "description": "Desvanecimiento o desmayo: valoracion, posicion y que no hacer.",
    "category": "neuro"
  },
  {
    "id": "WOuPi1UI-FA",
    "title": "CONVULSIONES, ¿Qué pasa en el cuerpo? ¿Cómo actuar? - Transporte de Mercancias Peligrosas #07",
    "description": "Convulsiones: proteccion, posicion lateral y senales de alarma.",
    "category": "neuro"
  },
  {
    "id": "dT8ZaBafD6E",
    "title": "QUEMADURAS, ¿Qué pasa en el cuerpo? ¿Cómo actuar? - Transporte de Mercancias Peligrosas #08",
    "description": "Quemaduras: enfriamiento, cubrimiento y criterios de gravedad.",
    "category": "trauma"
  },
  {
    "id": "UboP_htdgec",
    "title": "ACCIDENTE DE TRÁFICO, ¿Cómo actuar? - Transporte de Mercancias Peligrosas #09",
    "description": "Accidente de trafico: seguridad en escena y atencion inicial.",
    "category": "trauma"
  },
  {
    "id": "fzyiPQlEYhY",
    "title": "AMPUTACIONES, ¿Qué pasa en el cuerpo? ¿Cómo actuar? - Transporte de Mercancias Peligrosas #10",
    "description": "Amputaciones: control de hemorragia y cuidado del segmento.",
    "category": "trauma"
  },
  {
    "id": "Fp3Mum2EvQ8",
    "title": "¿CÓMO ACTUAR EN UN INCENDIO? - Todo lo que necesita saber",
    "description": "Incendio: evacuacion, seguridad y primeros auxilios.",
    "category": "emergencia"
  },
  {
    "id": "XksWquKcmgc",
    "title": "HEMORRAGIA - ¿QUÉ hay que HACER para cortar el sangrado?",
    "description": "Hemorragia: tecnicas para cortar el sangrado de forma segura.",
    "category": "trauma"
  },
  {
    "id": "EcO9c54pFDk",
    "title": "¿Qué HACER ante la FRACTURA de un HUESO?",
    "description": "Fractura: inmovilizacion, analgesia inicial y traslado seguro.",
    "category": "trauma"
  },
  {
    "id": "WQyWpJ_QU-s",
    "title": "PRIMEROS AUXILIOS - REANIMACIÓN CARDIOPULMONAR BÁSICA, SHOCK ANAFILÁCTICO y CRISIS CONVULSIVA",
    "description": "Compilado: RCP basica, shock anafilactico y crisis convulsiva.",
    "category": "resumen"
  },
  {
    "id": "pAIcN_MHNeA",
    "title": "PRIMEROS AUXILIOS   HEMORRAGIAS, AMPUTACIÓN de una parte del cuerpo y cómo atender una FRACTURA",
    "description": "Compilado: hemorragias, amputacion y atencion de una fractura.",
    "category": "resumen"
  },
  {
    "id": "C-BT8KjiW8Y",
    "title": "PRIMEROS AUXILIOS - PARTO EN LA CALLE, maniobra de HEIMLICH en un ATRAGANTADO, DESMAYO, AHOGAMIENTO",
    "description": "Compilado: parto en la calle, Heimlich, desmayo y ahogamiento.",
    "category": "resumen"
  },
  {
    "id": "xoj8wnwBoNM",
    "title": "PRIMEROS AUXILIOS-CÓMO actuar en un INCENDIO, las QUEMADURAS, qué hacer en un ACCIDENTE DE TRÁFICO",
    "description": "Compilado: incendio, quemaduras y accidente de trafico.",
    "category": "resumen"
  }
];

function buildYoutubeEmbedUrl(videoId) {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    cc_load_policy: "1",
    cc_lang_pref: "es",
    playsinline: "1",
  });
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
}

function buildYoutubeWatchUrl(videoId) {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
}

function initVideosPage() {
  const grid = document.querySelector("[data-video-grid]");
  const filters = document.querySelector("[data-video-filters]");
  const countEl = document.querySelector("[data-video-count]");
  if (!grid || !filters) return;

  if (countEl) countEl.textContent = String(VIDEO_LIBRARY.length);

  let activeFilter = "all";

  const renderFilters = () => {
    filters.innerHTML = Object.entries(VIDEO_CATEGORIES)
      .map(([key, meta]) => {
        const count =
          key === "all"
            ? VIDEO_LIBRARY.length
            : VIDEO_LIBRARY.filter((video) => video.category === key).length;
        return `<button type="button" class="videos-filter-btn${key === activeFilter ? " active" : ""}" data-filter="${key}">
          <span aria-hidden="true">${meta.icon}</span>
          ${meta.label}
          <em>${count}</em>
        </button>`;
      })
      .join("");
  };

  const renderGrid = () => {
    const items =
      activeFilter === "all"
        ? VIDEO_LIBRARY
        : VIDEO_LIBRARY.filter((video) => video.category === activeFilter);

    grid.innerHTML = items
      .map((video, index) => {
        const category = VIDEO_CATEGORIES[video.category];
        const safeTitle = video.title.replace(/"/g, "&quot;");
        return `<article class="video-card card accent-blue" data-video-id="${video.id}" style="--card-delay:${(index % 6) * 70}ms">
          <div class="video-embed-inline">
            <iframe
              src="${buildYoutubeEmbedUrl(video.id)}"
              title="${safeTitle}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowfullscreen
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
          <div class="video-card-body">
            <span class="video-category-pill">${category?.icon || ""} ${category?.label || "Video"}</span>
            <h3>${video.title}</h3>
            <p>${video.description}</p>
            <div class="video-card-actions">
              <a class="doc-link video-youtube-link" href="${buildYoutubeWatchUrl(video.id)}" target="_blank" rel="noopener noreferrer">Ver en YouTube</a>
              <span class="video-cc-badge-inline" aria-hidden="true">CC ES</span>
            </div>
          </div>
        </article>`;
      })
      .join("");

    initCardAnimations();
    if (typeof initWaveMicrointeractions === "function") initWaveMicrointeractions();
  };

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter || "all";
    renderFilters();
    renderGrid();
  });

  renderFilters();
  renderGrid();
}


function ensureArgoIntegrationMeta() {
  [
    ["argo-storage-prefix", STORAGE_PREFIX],
    ["argo-class-slots", String(CLASS_KEYS.length)],
    ["argo-final-max-pts", String(ARGO_FINAL_MAX_PTS)],
  ].forEach(([name, content]) => {
    if (document.querySelector(`meta[name="${name}"]`)) return;
    const meta = document.createElement("meta");
    meta.name = name;
    meta.content = content;
    document.head.appendChild(meta);
  });
}

function bootApp() {
  if (appBooted) return;
  appBooted = true;

  document.documentElement.classList.add("js-ready");
  if (/Android/i.test(navigator.userAgent)) {
    document.documentElement.classList.add("is-android");
  }
  if (window.matchMedia("(pointer: coarse)").matches) {
    document.documentElement.classList.add("is-touch");
  }
  if (window.matchMedia("(pointer: fine)").matches) {
    document.documentElement.classList.add("is-pointer-fine");
  }
  initUserScrollGuard();
  ensureArgoIntegrationMeta();

  resetStaleProgress();
  migrateEvalBankSessions();
  migrateClassCompletionFlags();
  enhanceBrand();
  enhanceTopbar();
  enhanceFooter();
  enhanceClassHero();
  initCourseNavigation();
  markActiveNav();
  updateTopbarProgress();
  if (!enforceCurrentPageAccess()) return;
  applyProgressGates();
  syncProgressToArgo();
  initCardImages();
  initTypewriter();
  initCardAnimations();
  initWaveMicrointeractions();
  watchWaveDom();
  initSlotUi();
  updateHomeDashboard();
  initResetButtons();
  migrateLegacyVoiceKeys();
  initVoiceAssistant();

  const pageType = document.body.dataset.pageType;

  if (pageType === "home") return;

  if (pageType === "galeria" || pageType === "videos") {
    initVideosPage();
    return;
  }

  if (pageType === "siniestros") {
    initSiniestrosPage();
    return;
  }

  if (pageType === "final") {
    initFinalEvaluation();
    return;
  }

  if (pageType === "gamified-module" || pageType === "gamified-final") {
    initEvaluationAssistantPause();
    return;
  }

  if (classData[pageType]) {
    initClass(pageType);
  }
}

function initSiniestrosPage() {
  const track = document.querySelector(".slider-track");
  const slides = document.querySelectorAll(".stats-slider .slide");
  const prevButton = document.querySelector(".slider-btn.prev");
  const nextButton = document.querySelector(".slider-btn.next");
  const dots = document.querySelectorAll(".slider-dot");
  const progressFill = document.querySelector("[data-siniestros-progress-fill]");
  const progressLabel = document.querySelector("[data-siniestros-progress-label]");
  let currentSlide = 0;
  let sliderInterval;

  function showSlide(index) {
    if (!track || !slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === currentSlide);
    });
  }

  function startSlider() {
    if (!slides.length) return;
    sliderInterval = window.setInterval(() => showSlide(currentSlide + 1), 4500);
  }

  function resetSlider() {
    window.clearInterval(sliderInterval);
    startSlider();
  }

  if (prevButton && nextButton && slides.length) {
    prevButton.addEventListener("click", () => {
      showSlide(currentSlide - 1);
      resetSlider();
    });
    nextButton.addEventListener("click", () => {
      showSlide(currentSlide + 1);
      resetSlider();
    });
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        resetSlider();
      });
    });
    const slider = document.querySelector(".stats-slider");
    if (slider) {
      slider.addEventListener("mouseenter", () => window.clearInterval(sliderInterval));
      slider.addEventListener("mouseleave", startSlider);
    }
    startSlider();
  }

  function updateReadingProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
    if (progressFill) progressFill.style.width = `${percent}%`;
    if (progressLabel) progressLabel.textContent = `Lectura ${percent}%`;
    updatePaylineSymbols(percent);
  }

  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  updateReadingProgress();
  slotEnhanceControls();
}

function clearAllClassSessions() {
  CLASS_KEYS.forEach((key) => {
    storageRemove(`${STORAGE_PREFIX}-${key}`);
    storageRemove(`${STORAGE_PREFIX}-${key}-session`);
    storageRemove(`${STORAGE_PREFIX}-${key}-complete`);
  });
  storageRemove(`${STORAGE_PREFIX}-final`);
  storageRemove(`${STORAGE_PREFIX}-complete-migrated`);
  storageRemove(`${STORAGE_PREFIX}-eval-bank`);
}

function resetStaleProgress() {
  if (storageGet(`${STORAGE_PREFIX}-version`) === COURSE_PROGRESS_VERSION) return;
  clearAllClassSessions();
  storageSet(`${STORAGE_PREFIX}-version`, COURSE_PROGRESS_VERSION);
}

function markActiveNav() {
  const current = location.pathname.split("/").pop() || "index.html";
  const lessonMatch = current.match(/^clase(\d+)\.html$/i);
  const evaluationMatch = current.match(/^evaluacion-modulo-(\d+)\.html$/i);
  const currentModule =
    evaluationMatch?.[1] ||
    (lessonMatch && typeof MODULE_BY_LESSON !== "undefined"
      ? MODULE_BY_LESSON[lessonMatch[1]]
      : null);

  document.querySelectorAll(".module-nav a, .nav-class-grid a, .nav-pill, .course-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;
    link.classList.toggle("active", href.endsWith(current));
  });

  document.querySelectorAll(".nav-module-dropdown[data-module]").forEach((dropdown) => {
    const isActiveModule = currentModule && dropdown.dataset.module === currentModule;
    dropdown.classList.toggle("is-current-module", Boolean(isActiveModule));
    dropdown.querySelector(":scope > .nav-dropdown-toggle")?.classList.toggle("active", Boolean(isActiveModule));
  });
}

function getProgressSummary() {
  let approved = 0;
  let totalPercent = 0;
  CLASS_KEYS.forEach((key) => {
    const value = Number(storageGet(`${STORAGE_PREFIX}-${key}`, 0) || 0);
    totalPercent += value;
    if (isClassApproved(key)) approved += 1;
  });
  const average = CLASS_KEYS.length ? Math.round(totalPercent / CLASS_KEYS.length) : 0;
  return { approved, total: CLASS_KEYS.length, average };
}

function updateHomeDashboard() {
  const approvedEl = document.querySelector("[data-home-approved]");
  if (!approvedEl) return;
  const summary = getProgressSummary();
  const progressPercent = summary.total ? Math.round((summary.approved / summary.total) * 100) : 0;
  let badge = "En entrenamiento";
  if (summary.approved >= summary.total) badge = "Conductor MP certificado";
  else if (summary.approved >= Math.ceil(summary.total * 0.5)) badge = "Conductor MP en progreso";

  document.querySelector("[data-home-approved]").textContent = `${summary.approved}/${summary.total}`;
  const avg = document.querySelector("[data-home-average]");
  const bdg = document.querySelector("[data-home-badge]");
  const fill = document.querySelector("[data-home-progress-fill]");
  const label = document.querySelector("[data-home-progress-label]");
  if (avg) avg.textContent = `${summary.average}%`;
  if (bdg) bdg.textContent = badge;
  if (fill) fill.style.width = `${progressPercent}%`;
  if (label) label.textContent = `${progressPercent}% de clases aprobadas`;
  updatePaylineSymbols(progressPercent);
  initHomeChips();
  initHomeClassScores();
}

function initResetButtons() {
  document.querySelectorAll("[data-reset-scores]").forEach((button) => {
    button.addEventListener("click", () => {
      clearAllClassSessions();
      updateHomeDashboard();
      applyProgressGates();
      button.textContent = "Puntajes reiniciados";
      setTimeout(() => { button.textContent = "Reiniciar puntajes"; }, 1600);
    });
  });
}

function initClass(classId) {
  const data = classData[classId];
  if (!data) return;

  delete document.body.dataset.classFinished;
  delete document.body.dataset.evalFailed;
  resetClassActivityState();

  currentScore = 0;
  currentStreak = 0;
  bestStreak = 0;
  correctCount = 0;
  wrongCount = 0;
  stepsCompleted = 0;

  currentMaxScore = data.quiz.length + getScenarioMax(data.scenario) + getGameMax(data.game);
  stepsTotal = data.quiz.length + 1 + 1; // quiz preguntas + escenario + juego
  hudDisplayedScore = 0;
  restoreClassSession(classId);
  hydrateHudFromSavedPercent(classId);
  initSlotUi();
  initClassEvaluationControls(classId);
  initActivityHelpBlocks(classId, data);
  initEvaluationAssistantPause();
  updateHud(false);

  initQuiz(classId, data);
  initScenario(classId, data);
  initSpecialGame(classId, data);

  requestAnimationFrame(() => {
    updateHud(false);
    updateClassRestartVisibility(classId);
  });
}

function getScenarioMax(scenario) {
  return Math.max(...scenario.options.map((option) => option.points));
}

function getGameMax(game) {
  if (game.type === "identify") return game.items.filter((item) => item.correct).length;
  if (game.type === "truefalse") return game.statements.length;
  if (game.type === "sort") return game.steps.length;
  if (game.type === "matchcolor") return game.pairs.length;
  return 0;
}

function addPoints(points) {
  const gained = Number(points);
  if (!Number.isFinite(gained) || gained <= 0) return;
  currentScore = Math.min(currentScore + gained, currentMaxScore);
}

function registerAnswer(correct) {
  if (correct) {
    correctCount += 1;
    currentStreak += 1;
    bestStreak = Math.max(bestStreak, currentStreak);
  } else {
    wrongCount += 1;
    currentStreak = 0;
  }
}

function updateHudProgress() {
  const fill = document.querySelector("[data-hud-progress-fill]");
  const label = document.querySelector("[data-hud-progress-label]");
  const activityPercent = stepsTotal ? Math.round((stepsCompleted / stepsTotal) * 100) : 0;
  const scorePercent = currentMaxScore
    ? Math.round((Number.isFinite(currentScore) ? currentScore : 0) / currentMaxScore * 100)
    : 0;
  if (fill) fill.style.width = `${activityPercent}%`;
  if (label) {
    label.textContent = stepsCompleted >= stepsTotal && stepsTotal > 0
      ? `${scorePercent}% puntaje · Modulo evaluado`
      : `${activityPercent}% actividades · ${scorePercent}% puntaje`;
  }
  updatePaylineSymbols(activityPercent);

  const pageType = document.body.dataset.pageType;
  if (pageType && classData[pageType]) {
    updateClassRestartVisibility(pageType);
  }
}

function completeStep() {
  stepsCompleted = Math.min(stepsCompleted + 1, stepsTotal);
  updateHudProgress();
}

function updateHud(animate = false) {
  const scoreEl = document.querySelector("[data-hud-score]");
  const streakEl = document.querySelector("[data-hud-streak]");
  const correctEl = document.querySelector("[data-hud-correct]");
  const wrongEl = document.querySelector("[data-hud-wrong]");

  const safeScore = Number.isFinite(currentScore) ? currentScore : 0;
  const safeMax = Number.isFinite(currentMaxScore) ? currentMaxScore : 0;

  if (scoreEl) {
    scoreEl.classList.add("slot-credits");
    const scoreText = `${safeScore}/${safeMax}`;
    const canAnimate = animate && !slotReduced() && hudDisplayedScore !== safeScore;
    if (canAnimate) {
      slotAnimateValue(scoreEl, hudDisplayedScore, safeScore, (value) => `${value}/${safeMax}`);
    } else {
      scoreEl.textContent = scoreText;
    }
    hudDisplayedScore = safeScore;
  }
  if (streakEl) {
    if (animate && Number(streakEl.textContent) < bestStreak) {
      streakEl.classList.add("slot-counter-pop");
      window.setTimeout(() => streakEl.classList.remove("slot-counter-pop"), 600);
    }
    streakEl.textContent = String(bestStreak);
  }
  if (correctEl) correctEl.textContent = String(correctCount);
  if (wrongEl) wrongEl.textContent = String(wrongCount);

  updateHudProgress();
}

function showFeedback(element, correct, message) {
  if (!element) return;
  element.className = `feedback show ${correct ? "correct" : "wrong"}`;
  element.innerHTML = `<strong>${correct ? "Correcto" : "Revisa"}.</strong> ${message}`;
}

function shuffle(array) {
  const copy = array.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleQuestionOptions(question) {
  return shuffle(question.options.map((text, originalIndex) => ({ text, originalIndex })));
}

/* ===== TRAGAMONEDAS / SLOT GAMIFICATION ===== */
function slotReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function slotAnimateValue(element, from, to, format, duration = 480) {
  if (!element) return;
  const startValue = Number.isFinite(from) ? from : 0;
  const endValue = Number.isFinite(to) ? to : 0;
  if (slotReduced() || startValue === endValue) {
    element.textContent = format(endValue);
    return;
  }
  const start = performance.now();
  const step = (now) => {
    const ts = typeof now === "number" && Number.isFinite(now) ? now : performance.now();
    const progress = Math.min(Math.max((ts - start) / duration, 0), 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(startValue + (endValue - startValue) * eased);
    element.textContent = format(value);
    if (progress < 1) requestAnimationFrame(step);
    else element.textContent = format(endValue);
  };
  requestAnimationFrame(step);
}

function slotFloatPoints(anchor, text) {
  if (!text || slotReduced()) return;
  const rect = anchor?.getBoundingClientRect?.();
  const floater = document.createElement("div");
  floater.className = "slot-float-points";
  floater.textContent = text;
  floater.style.left = rect ? `${rect.left + rect.width / 2}px` : "50%";
  floater.style.top = rect ? `${rect.top}px` : "40%";
  document.body.appendChild(floater);
  window.setTimeout(() => floater.remove(), 1100);
}

function slotBanner(message, type = "multiplier") {
  if (slotReduced()) return;
  const banner = document.createElement("div");
  banner.className = `slot-banner slot-banner--${type}`;
  banner.innerHTML = `<span>${message}</span>`;
  document.body.appendChild(banner);
  requestAnimationFrame(() => banner.classList.add("show"));
  window.setTimeout(() => {
    banner.classList.remove("show");
    window.setTimeout(() => banner.remove(), 350);
  }, 2200);
}

function slotPlayMini({ win = true, points = 1 } = {}) {
  if (slotReduced()) return;
  const winSymbol = win ? shuffle(SLOT_SYMBOLS)[0] : "7";
  const symbols = win
    ? [winSymbol, winSymbol, winSymbol]
    : [SLOT_SYMBOLS[0], SLOT_SYMBOLS[1], SLOT_SYMBOLS[2]];

  const overlay = document.createElement("div");
  overlay.className = "slot-mini-popup";
  overlay.innerHTML = `
    <div class="slot-mini-machine ${win ? "is-win" : "is-lose"}">
      <div class="slot-mini-reels">
        ${symbols.map((symbol) => `
          <div class="slot-mini-reel">
            <div class="slot-mini-reel-inner">
              ${SLOT_SYMBOLS.map((item) => `<span>${item}</span>`).join("")}
              <span class="slot-stop">${symbol}</span>
            </div>
          </div>
        `).join("")}
      </div>
      <p class="slot-mini-label">${win ? `+${points} CREDITO${points > 1 ? "S" : ""}` : "¡Casi! Sigue intentando"}</p>
    </div>
  `;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("show"));
  window.setTimeout(() => {
    overlay.classList.remove("show");
    window.setTimeout(() => overlay.remove(), 300);
  }, win ? 1700 : 1300);
}

function buildJackpotReels(symbol = "7") {
  return `
    <div class="jackpot-reels" aria-hidden="true">
      ${[0, 1, 2].map(() => `
        <div class="jackpot-reel">
          <div class="jackpot-reel-strip">
            ${SLOT_SYMBOLS.map((item) => `<span>${item}</span>`).join("")}
            <span class="jackpot-stop">${symbol}</span>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function slotPullLever(button) {
  if (!button || slotReduced()) return;
  button.classList.add("lever-pulled");
  window.setTimeout(() => button.classList.remove("lever-pulled"), 550);
}

function slotEnhanceControls(root = document) {
  root.querySelectorAll(
    "[data-spin], [data-check], [data-next], .activity-card .primary-btn, .activity-card .nav-btn.primary-btn"
  ).forEach((button) => button.classList.add("slot-lever-btn"));
}

function initPaylineTracks() {
  document.querySelectorAll(".score-card, .cifras-reading").forEach((card) => {
    if (card.querySelector(".payline-wrap")) return;
    const track = card.querySelector(".progress-track");
    if (!track) return;
    const wrap = document.createElement("div");
    wrap.className = "payline-wrap";
    const symbols = document.createElement("div");
    symbols.className = "payline-symbols";
    symbols.innerHTML = Array.from({ length: 7 }, (_, index) => `
      <span class="payline-symbol" data-payline="${index}">${SLOT_SYMBOLS[index % SLOT_SYMBOLS.length]}</span>
    `).join("");
    track.parentNode.insertBefore(wrap, track);
    wrap.appendChild(symbols);
    wrap.appendChild(track);
  });
}

function updatePaylineSymbols(percent) {
  const lit = Math.min(7, Math.max(0, Math.round((percent / 100) * 7)));
  document.querySelectorAll(".payline-symbol").forEach((symbol, index) => {
    symbol.classList.toggle("is-lit", index < lit);
    symbol.classList.toggle("is-win", lit === 7 && index === 6);
  });
}

function formatClassScoreLabel(key, percent) {
  if (key === "final") {
    return percent > 0 ? `Puntaje final: ${percent} pts` : "Sin intentos aun";
  }
  if (percent > 0) {
    return `Mejor puntaje: ${percent}%${percent >= CLASS_PASS_PERCENT ? " · Aprobado" : ""}`;
  }
  return "Sin intentos aun";
}

function initHomeClassScores() {
  if (document.body.dataset.pageType !== "home") return;

  document.querySelectorAll("body[data-page-type='home'] .grid .module-card").forEach((card, index) => {
    const key = CLASS_KEYS[index];
    if (!key) return;
    const percent = classScorePercent(key);
    let badge = card.querySelector(".class-score-badge");
    if (!badge) {
      badge = document.createElement("p");
      badge.className = "class-score-badge";
      badge.dataset.classScore = key;
      const link = card.querySelector(".doc-link");
      if (link) link.insertAdjacentElement("beforebegin", badge);
      else card.appendChild(badge);
    }
    badge.textContent = formatClassScoreLabel(key, percent);
    badge.classList.toggle("is-passed", percent >= CLASS_PASS_PERCENT);
  });
}

function initHomeChips() {
  if (document.body.dataset.pageType !== "home") return;
  const cards = document.querySelectorAll("body[data-page-type='home'] .grid .module-card");
  cards.forEach((card, index) => {
    const key = CLASS_KEYS[index];
    if (!key) return;
    const approved = isClassApproved(key);
    const accessible = isClassAccessible(key);
    card.classList.toggle("chip-unlocked", approved);
    card.classList.toggle("chip-locked", !accessible);
    const title = card.querySelector("h3");
    if (!title) return;
    let badge = title.querySelector(".chip-badge");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "chip-badge";
      title.prepend(badge);
    }
    badge.classList.toggle("is-unlocked", approved);
    badge.classList.toggle("is-locked", !accessible);
    badge.classList.toggle("is-progress", accessible && !approved);
    if (!accessible) badge.textContent = "BLOQUEADA";
    else if (approved) badge.textContent = "APROBADA";
    else badge.textContent = "EN CURSO";

    const docLink = card.querySelector(".doc-link");
    lockLink(
      docLink,
      !accessible,
      `Necesitas al menos ${CLASS_PASS_PERCENT}% en el modulo anterior para abrir esta seccion.`,
    );
  });

  const evalLink = document.querySelector('.pill-row a[href*="evaluacion-final"]');
  if (evalLink) {
    lockLink(
      evalLink,
      !allClassesApproved(),
      `Aprueba todos los modulos con al menos ${CLASS_PASS_PERCENT}% para la evaluacion final.`,
    );
  }
}

function slotHandleAnswer(correct, points, sourceEl) {
  const prevStreak = currentStreak;
  registerAnswer(correct);
  if (correct) {
    if (points > 0) addPoints(points);
    slotPlayMini({ win: true, points: points || 1 });
    if (sourceEl) slotFloatPoints(sourceEl, `+${points || 1}`);
    if (currentStreak === 3) slotBanner("MULTIPLICADOR x3", "multiplier");
    else if (currentStreak > 3 && currentStreak % 3 === 0) {
      slotBanner(`RACHA x${currentStreak}`, "multiplier");
    }
  } else {
    slotPlayMini({ win: false });
    slotBanner(
      prevStreak >= 2 ? "¡CASI! Perdiste la racha" : "¡CASI! Una mas y sumas puntos",
      "nearmiss"
    );
  }
  updateHud(true);
  const pageType = document.body.dataset.pageType;
  if (pageType && classData[pageType]) {
    persistClassSession(pageType);
  }
}

function initSlotUi() {
  initPaylineTracks();
  initHomeChips();
  slotEnhanceControls();
  document.querySelectorAll(".game-hud").forEach((hud) => hud.classList.add("slot-hud"));
  document.querySelectorAll("[data-hud-score], [data-final-score]").forEach((el) => {
    el.classList.add("slot-credits");
  });
  if (!window.__slotLeverBound) {
    window.__slotLeverBound = true;
    document.addEventListener("click", (event) => {
      const button = event.target.closest(".slot-lever-btn");
      if (button) slotPullLever(button);
    }, true);
  }
}

function createEvalHelpBlock(summary, bodyHtml, extraClass = "", openByDefault = false) {
  const details = document.createElement("details");
  details.className = `eval-help${extraClass ? ` ${extraClass}` : ""}`;
  if (openByDefault) details.open = true;
  details.innerHTML = `
    <summary>${summary}</summary>
    <div class="eval-help__body">${bodyHtml}</div>
  `;
  return details;
}

function buildQuizHelpMarkup(hintText) {
  if (!hintText) return "";
  return `
    <button type="button" class="eval-help-btn" data-hint-toggle aria-expanded="false">Ayuda</button>
    <div class="eval-hint-panel" data-hint-panel hidden>
      <p>${hintText}</p>
    </div>
  `;
}

function bindQuizHelpToggle(root) {
  if (!root) return;
  const button = root.querySelector("[data-hint-toggle]");
  const panel = root.querySelector("[data-hint-panel]");
  if (!button || !panel) return;
  button.addEventListener("click", () => {
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    button.setAttribute("aria-expanded", willOpen ? "true" : "false");
    button.classList.toggle("is-open", willOpen);
  });
}

function activityHelpHtml(hintText) {
  if (!hintText) return "";
  return `<div class="activity-help-head">${buildQuizHelpMarkup(hintText)}</div>`;
}

function bindActivityHelp(container) {
  bindQuizHelpToggle(container?.querySelector(".activity-help-head"));
}

function getScenarioHint(classId, scenario) {
  return scenario?.hint || classData[classId]?.evalRules?.scenario || DEFAULT_EVAL_RULES.scenario;
}

function getGameHint(classId, game) {
  if (game?.hint) return game.hint;
  if (game?.reference) return `Revisa en el contenido: ${game.reference}.`;
  return classData[classId]?.evalRules?.game || DEFAULT_EVAL_RULES.game;
}

function ensureEvaluationSectionMarker() {
  const activities = document.querySelector(".activities");
  if (!activities || document.querySelector(".eval-section-marker")) return;
  const marker = document.createElement("div");
  marker.className = "eval-section-marker";
  marker.innerHTML = `
    <span class="eval-section-marker__eyebrow">Zona de evaluacion</span>
    <strong>Quiz · Escenario · Reto</strong>
    <span class="eval-section-marker__hint">Desplazate aqui para responder. Usa los botones <em>Ayuda</em> e <em>Instrucciones</em>.</span>
  `;
  activities.parentNode.insertBefore(marker, activities);
}

function getClassEvalRules(data) {
  return {
    quiz: data?.evalRules?.quiz || DEFAULT_EVAL_RULES.quiz,
    scenario: data?.evalRules?.scenario || DEFAULT_EVAL_RULES.scenario,
    game: data?.evalRules?.game || DEFAULT_EVAL_RULES.game,
  };
}

function injectActivityHelp(hostSelector, summary, bodyText) {
  const host = document.querySelector(hostSelector)?.closest(".activity-card");
  if (!host || host.querySelector(".eval-help--activity")) return;
  const help = createEvalHelpBlock(summary, `<p>${bodyText}</p>`, "eval-help--activity", true);
  const lead = host.querySelector(".lead");
  if (lead) lead.after(help);
  else host.querySelector("header")?.after(help);
}

function initActivityHelpBlocks(classId, data) {
  if (!data) return;
  const rules = getClassEvalRules(data);
  injectActivityHelp("[data-quiz]", "Instrucciones del quiz", rules.quiz);
  injectActivityHelp("[data-scenario]", "Instrucciones del escenario", rules.scenario);
  injectActivityHelp("[data-special-game]", "Instrucciones del reto", rules.game);
}

function setEvaluationAssistantPaused(paused) {
  if (evaluationAssistantPaused === paused) return;
  evaluationAssistantPaused = paused;
  if (paused) {
    stopVoiceNarration();
    window.clearTimeout(voiceAssistantState.scrollTimer);
    window.clearTimeout(voiceAssistantState.narrationAdvanceTimer);
    voiceAssistantState.narrationAdvanceTimer = 0;
  } else if (voiceAssistantState.enabled && !voiceAssistantState.paused) {
    scheduleVoiceNarrationCheck();
  }
}

function getFinalQuestionHint(question) {
  if (!question) return "";
  if (question.hint) return question.hint;
  if (FINAL_QUESTION_HINTS[question.text]) return FINAL_QUESTION_HINTS[question.text];
  return FINAL_CATEGORY_HINTS[question.category] || "Repasa el contenido del modulo correspondiente.";
}

function initFinalEvaluationHelp() {
  const wheelLayout = document.querySelector(".wheel-layout");
  if (!wheelLayout) return;

  let toolbar = document.querySelector(".evaluation-toolbar");
  if (!toolbar) {
    toolbar = document.createElement("section");
    toolbar.className = "evaluation-toolbar";
    toolbar.setAttribute("aria-label", "Instrucciones evaluacion final");
    const copy = document.createElement("div");
    copy.className = "evaluation-toolbar__copy";
    copy.innerHTML = `
      <p class="evaluation-toolbar__title">Evaluacion final del curso</p>
      <p class="evaluation-toolbar__hint">Lanza el dado, responde 15 retos y alcanza al menos ${FINAL_PASS_SCORE} puntos para certificarte.</p>
    `;
    copy.appendChild(
      createEvalHelpBlock("Instrucciones de la evaluacion", FINAL_EVAL_GLOBAL_HELP, "eval-help--toolbar", true),
    );
    toolbar.appendChild(copy);
    wheelLayout.parentNode.insertBefore(toolbar, wheelLayout);
  }
  if (!toolbar.querySelector("[data-restart-class-eval]")) {
    toolbar.appendChild(createRestartEvaluationButton("final"));
  }

  const finalScoreCard = document.querySelector(".score-card");
  if (finalScoreCard) {
    let wrap = finalScoreCard.querySelector(".eval-controls");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "eval-controls";
      const label = finalScoreCard.querySelector("[data-final-progress-label]");
      if (label) label.after(wrap);
      else finalScoreCard.appendChild(wrap);
    }
    if (!wrap.querySelector("[data-restart-class-eval]")) {
      const mini = createRestartEvaluationButton("final");
      mini.classList.add("eval-restart-btn--compact");
      wrap.appendChild(mini);
    }
  }

  const wheelPanel = document.querySelector(".wheel-panel");
  if (wheelPanel && !wheelPanel.querySelector(".eval-help--activity")) {
    const help = createEvalHelpBlock(
      "Instrucciones del dado",
      `<p>${FINAL_EVAL_WHEEL_RULES}</p>`,
      "eval-help--activity",
      true,
    );
    const header = wheelPanel.querySelector(".card-header, header");
    if (header) header.after(help);
    else wheelPanel.prepend(help);
  }

  const finalPanel = document.querySelector(".final-panel");
  if (finalPanel && !finalPanel.querySelector(".eval-help--activity")) {
    const help = createEvalHelpBlock(
      "Instrucciones del reto",
      `<p>${FINAL_EVAL_RETO_RULES}</p>`,
      "eval-help--activity",
      true,
    );
    const header = finalPanel.querySelector(".card-header, header");
    if (header) header.after(help);
    else finalPanel.prepend(help);
  }

  let bottomBar = document.querySelector("[data-eval-restart-bar]");
  if (!bottomBar) {
    bottomBar = document.createElement("div");
    bottomBar.className = "eval-restart-bar";
    bottomBar.dataset.evalRestartBar = "1";
    wheelLayout.after(bottomBar);
  }
  if (!bottomBar.querySelector("[data-restart-class-eval]")) {
    bottomBar.appendChild(createRestartEvaluationButton("final"));
  }
}

function isEvaluationNarrationBlocked(card) {
  if (!evaluationAssistantPaused) return false;
  if (card?.closest?.(".activities, .evaluation-toolbar, .wheel-layout, .final-panel, .eval-help, .gamified-eval-shell")) return true;
  return evaluationAssistantPaused;
}

function updateEvaluationAssistantPauseFromViewport() {
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  let shouldPause = false;

  document.querySelectorAll(".activities, .wheel-layout, .gamified-eval-shell").forEach((section) => {
    const rect = section.getBoundingClientRect();
    const visibleHeight = Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);
    const ratio = visibleHeight / Math.max(rect.height, 1);
    if (ratio >= 0.08 && rect.top < viewportHeight * 0.85) shouldPause = true;
  });

  const toolbar = document.querySelector(".evaluation-toolbar");
  if (toolbar) {
    const rect = toolbar.getBoundingClientRect();
    if (rect.top < viewportHeight * 0.92 && rect.bottom > 0) shouldPause = true;
  }

  setEvaluationAssistantPaused(shouldPause);
}

function initEvaluationAssistantPause() {
  if (window.__evalAssistantPauseBound) {
    updateEvaluationAssistantPauseFromViewport();
    return;
  }
  window.__evalAssistantPauseBound = true;

  const syncPause = () => updateEvaluationAssistantPauseFromViewport();

  document.querySelectorAll(".activities, .wheel-layout, .gamified-eval-shell").forEach((section) => {
    section.dataset.evalPauseBound = "1";
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        () => syncPause(),
        { threshold: [0, 0.08, 0.2, 0.4] },
      );
      observer.observe(section);
    }
  });

  window.addEventListener("scroll", syncPause, { passive: true });
  syncPause();
}

function failIdentifyEvaluation(classId, detail) {
  const key = String(classId);
  document.querySelectorAll("[data-special-game] [data-i]").forEach((btn) => {
    btn.disabled = true;
  });
  if (stepsCompleted < stepsTotal) completeStep();

  document.body.dataset.classFinished = "true";
  document.body.dataset.evalFailed = "1";

  const percent = currentMaxScore
    ? Math.round((Number.isFinite(currentScore) ? currentScore : 0) / currentMaxScore * 100)
    : 0;
  const previous = Number(storageGet(`${STORAGE_PREFIX}-${key}`, 0) || 0);
  const bestPercent = Math.max(previous, percent);

  persistClassSession(key);
  storageSet(`${STORAGE_PREFIX}-${key}`, bestPercent);
  storageRemove(`${STORAGE_PREFIX}-${key}-complete`);
  updateHomeDashboard();
  updateSavedPercentLabel(bestPercent);
  applyProgressGates();
  updateClassRestartVisibility(key);
  showEvaluationFailModal(key, detail);
}

function showEvaluationFailModal(classId, detail) {
  document.querySelector(".result-modal")?.remove();
  const key = String(classId);
  const scorePercent = currentMaxScore
    ? Math.round((Number.isFinite(currentScore) ? currentScore : 0) / currentMaxScore * 100)
    : classScorePercent(key);
  const overlay = document.createElement("div");
  overlay.className = "result-modal";
  overlay.innerHTML = `
    <article class="result-card failed">
      <div class="result-effect"><span class="warning-pulse">!</span></div>
      <span class="eyebrow">Reto no superado</span>
      <div class="result-icon">!</div>
      <h2>Perdiste esta evaluacion</h2>
      <p class="score-number">${scorePercent}%</p>
      <p>Marcaste una opcion incorrecta en el reto. Solo debes seleccionar las respuestas correctas, sin tocar las demas.</p>
      ${detail ? `<p class="muted">${detail}</p>` : ""}
      <div class="result-actions">
        <button class="nav-btn primary-btn slot-lever-btn" data-restart-class>Reiniciar evaluacion</button>
        <button class="nav-btn warning-btn slot-lever-btn" data-close>Revisar modulo</button>
        <a class="nav-btn warning-btn" href="./index.html">Inicio</a>
      </div>
    </article>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector("[data-restart-class]").addEventListener("click", () => showRestartConfirmModal(key));
  overlay.querySelector("[data-close]").addEventListener("click", () => {
    delete document.body.dataset.classFinished;
    overlay.remove();
    updateClassRestartVisibility(key);
  });
  applyProgressGates();
}

function resetClassEvaluation(classId, { reload = true } = {}) {
  const key = String(classId);
  storageRemove(sessionKey(key));
  storageRemove(`${STORAGE_PREFIX}-${key}-complete`);
  if (!isClassApproved(key)) {
    storageRemove(`${STORAGE_PREFIX}-${key}`);
  }
  delete document.body.dataset.classFinished;
  delete document.body.dataset.evalFailed;
  document.querySelector(".result-modal")?.remove();
  applyProgressGates();
  if (reload) location.reload();
}

function resetFinalEvaluation() {
  storageRemove(`${STORAGE_PREFIX}-final`);
  document.querySelector(".result-modal")?.remove();
  location.reload();
}

function showRestartConfirmModal(classId) {
  document.querySelector(".result-modal")?.remove();
  const isFinal = String(classId) === "final";
  const overlay = document.createElement("div");
  overlay.className = "result-modal";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "restart-eval-title");
  overlay.innerHTML = `
    <article class="result-card restart-confirm">
      <div class="result-effect restart-confirm-effect" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
      <span class="eyebrow">Confirmar reinicio</span>
      <div class="result-icon">↺</div>
      <h2 id="restart-eval-title">¿Reiniciar evaluacion?</h2>
      <p class="score-number">${isFinal ? "Dado · 15 retos" : "Quiz · Escenario · Reto"}</p>
      <p>${isFinal
        ? "Se reiniciara la evaluacion final. Volveras a lanzar el dado desde cero."
        : "Se borrara tu intento actual de este modulo. Empezaras de nuevo desde la primera pregunta."}</p>
      <p class="muted">${isFinal
        ? "Podras presentar de nuevo los 15 retos."
        : "Tu mejor puntaje guardado se mantendra solo si ya aprobaste el modulo."}</p>
      <div class="result-actions">
        <button type="button" class="nav-btn primary-btn slot-lever-btn" data-confirm-restart>Si, reiniciar</button>
        <button type="button" class="nav-btn warning-btn slot-lever-btn" data-cancel-restart>Cancelar</button>
      </div>
    </article>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector("[data-confirm-restart]").addEventListener("click", () => {
    if (isFinal) resetFinalEvaluation();
    else resetClassEvaluation(String(classId));
  });
  overlay.querySelector("[data-cancel-restart]").addEventListener("click", () => overlay.remove());
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.remove();
  });
}

function createRestartEvaluationButton(classId, extraClass = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `nav-btn warning-btn eval-restart-btn${extraClass ? ` ${extraClass}` : ""}`;
  button.dataset.restartClassEval = "1";
  button.textContent = "Reiniciar evaluacion";
  button.addEventListener("click", () => showRestartConfirmModal(classId));
  return button;
}

function mountRestartButton(host, classId, extraClass = "") {
  if (!host || host.querySelector("[data-restart-class-eval]")) return;
  host.appendChild(createRestartEvaluationButton(classId, extraClass));
}

function initClassEvaluationControls(classId) {
  const key = String(classId);

  ensureEvaluationSectionMarker();

  const activities = document.querySelector(".activities");
  if (!activities) return;

  let toolbar = document.querySelector(".evaluation-toolbar");
  if (!toolbar) {
    toolbar = document.createElement("section");
    toolbar.className = "evaluation-toolbar";
    toolbar.setAttribute("aria-label", "Controles de evaluacion");
    const copy = document.createElement("div");
    copy.className = "evaluation-toolbar__copy";
    copy.innerHTML = `
      <p class="evaluation-toolbar__title">Evaluacion del modulo</p>
      <p class="evaluation-toolbar__hint">Completa el quiz, el escenario y el reto. Necesitas al menos ${CLASS_PASS_PERCENT}% para aprobar.</p>
    `;
    const help = createEvalHelpBlock(
      "Instrucciones de la evaluacion",
      EVAL_GLOBAL_HELP,
      "eval-help--toolbar",
      true,
    );
    copy.appendChild(help);
    toolbar.appendChild(copy);
    activities.parentNode.insertBefore(toolbar, activities);
  }
  mountRestartButton(toolbar, key);

  const scoreCard = document.querySelector(".score-card");
  if (scoreCard) {
    let wrap = scoreCard.querySelector(".eval-controls");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "eval-controls";
      const label = scoreCard.querySelector("[data-hud-progress-label]");
      if (label) label.after(wrap);
      else scoreCard.appendChild(wrap);
    }
    mountRestartButton(wrap, key, "eval-restart-btn--compact");
  }

  let bottomBar = document.querySelector("[data-eval-restart-bar]");
  if (!bottomBar) {
    bottomBar = document.createElement("div");
    bottomBar.className = "eval-restart-bar";
    bottomBar.dataset.evalRestartBar = "1";
    activities.after(bottomBar);
  }
  mountRestartButton(bottomBar, key);

  updateClassRestartVisibility(key);
}

function updateClassRestartVisibility(_classId) {
  document.querySelectorAll(".eval-controls, .eval-restart-btn, [data-eval-restart-bar]").forEach((el) => {
    el.hidden = false;
  });
}

function migrateClassCompletionFlags() {
  if (storageGet(`${STORAGE_PREFIX}-complete-migrated`, "") === "1") return;
  CLASS_KEYS.forEach((key) => {
    if (isClassCompleted(key)) return;
    const pct = classScorePercent(key);
    if (pct < CLASS_PASS_PERCENT) return;
    try {
      const raw = storageGet(sessionKey(key));
      if (!raw) return;
      const session = JSON.parse(raw);
      const done = Number(session.stepsCompleted) || 0;
      const total = Number(session.stepsTotal) || 0;
      if (total > 0 && done >= total) {
        storageSet(`${STORAGE_PREFIX}-${key}-complete`, "1");
      }
    } catch (_e) {
      /* ignore */
    }
  });
  storageSet(`${STORAGE_PREFIX}-complete-migrated`, "1");
}

function migrateEvalBankSessions() {
  if (storageGet(`${STORAGE_PREFIX}-eval-bank`) === EVAL_BANK_VERSION) return;
  CLASS_KEYS.forEach((key) => storageRemove(`${STORAGE_PREFIX}-${key}-session`));
  storageSet(`${STORAGE_PREFIX}-eval-bank`, EVAL_BANK_VERSION);
}

const CELEBRATION_COLORS = ["#fcd116", "#ce1126", "#003893", "#22c55e", "#f59e0b", "#ffffff", "#00214a"];
let celebrationState = null;

function stopCourseCelebration() {
  if (!celebrationState) return;
  const { wrap, resizeHandler, animFrame, fadeTimer, removeTimer } = celebrationState;
  celebrationState.running = false;
  if (animFrame) cancelAnimationFrame(animFrame);
  if (fadeTimer) window.clearTimeout(fadeTimer);
  if (removeTimer) window.clearTimeout(removeTimer);
  if (resizeHandler) window.removeEventListener("resize", resizeHandler);
  wrap?.remove();
  celebrationState = null;
}

function launchCourseCelebration({ duration = 7000 } = {}) {
  stopCourseCelebration();

  const wrap = document.createElement("div");
  wrap.className = "course-celebration";
  wrap.setAttribute("aria-hidden", "true");
  const canvas = document.createElement("canvas");
  canvas.className = "course-celebration__canvas";
  wrap.appendChild(canvas);
  document.body.appendChild(wrap);

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    width = window.innerWidth || document.documentElement.clientWidth;
    height = window.innerHeight || document.documentElement.clientHeight;
    canvas.width = width;
    canvas.height = height;
  }

  function spawnBurst(count, fromTop = true) {
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: fromTop ? -20 - Math.random() * height * 0.35 : height * 0.15 + Math.random() * height * 0.35,
        w: 5 + Math.random() * 7,
        h: 8 + Math.random() * 10,
        color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)],
        rotation: Math.random() * 360,
        spin: (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 5,
        vy: 2.5 + Math.random() * 4.5,
        drift: (Math.random() - 0.5) * 0.06,
        shape: Math.random() > 0.35 ? "rect" : "circle",
      });
    }
  }

  function drawParticle(particle) {
    ctx.save();
    ctx.translate(particle.x, particle.y);
    ctx.rotate((particle.rotation * Math.PI) / 180);
    ctx.fillStyle = particle.color;
    if (particle.shape === "circle") {
      ctx.beginPath();
      ctx.arc(0, 0, particle.w * 0.55, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-particle.w / 2, -particle.h / 2, particle.w, particle.h);
    }
    ctx.restore();
  }

  function tick() {
    if (!celebrationState?.running) return;
    ctx.clearRect(0, 0, width, height);
    particles = particles.filter((particle) => particle.y < height + 50 && particle.x > -40 && particle.x < width + 40);
    particles.forEach((particle) => {
      particle.vx += particle.drift;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.045;
      particle.vx *= 0.998;
      particle.rotation += particle.spin;
      drawParticle(particle);
    });
    celebrationState.animFrame = requestAnimationFrame(tick);
  }

  const resizeHandler = () => resize();
  celebrationState = {
    wrap,
    running: true,
    animFrame: 0,
    fadeTimer: 0,
    removeTimer: 0,
    resizeHandler,
  };

  resize();
  spawnBurst(140);
  window.setTimeout(() => spawnBurst(100), 350);
  window.setTimeout(() => spawnBurst(90), 800);
  window.setTimeout(() => spawnBurst(80), 1400);
  window.setTimeout(() => spawnBurst(70, false), 2100);
  window.addEventListener("resize", resizeHandler, { passive: true });
  tick();

  celebrationState.fadeTimer = window.setTimeout(() => {
    if (!celebrationState) return;
    celebrationState.running = false;
    wrap.classList.add("is-fading");
  }, duration - 900);

  celebrationState.removeTimer = window.setTimeout(() => stopCourseCelebration(), duration);
}

function initQuiz(classId, data) {
  const box = document.querySelector("[data-quiz]");
  if (!box) return;

  if (classActivityState.quiz) {
    box.innerHTML = `<p class="game-prompt">Quiz completado. Puntaje actual: <strong>${currentScore}</strong>/${currentMaxScore}.</p><p class="lead">Continua con el escenario y el juego de refuerzo.</p>`;
    return;
  }

  let currentIndex = 0;
  const totalQuestions = data.quiz.length;

  function render() {
    if (currentIndex >= totalQuestions) {
      markActivityDone("quiz");
      persistClassSession(classId);
      box.innerHTML = `<p class="game-prompt">Quiz completado. Puntaje actual: <strong>${currentScore}</strong>/${currentMaxScore}.</p><p class="lead">Continua con el escenario y el juego de refuerzo.</p>`;
      saveClassScore(classId);
      return;
    }
    const question = data.quiz[currentIndex];
    const shuffled = shuffleQuestionOptions(question);
    const helpBlock = buildQuizHelpMarkup(question.hint);
    box.innerHTML = `
      <p class="game-prompt">Pregunta ${currentIndex + 1} de ${totalQuestions}</p>
      <div class="quiz-question-head">
        <p class="question-text">${question.text}</p>
        ${helpBlock}
      </div>
      <div class="options">
        ${shuffled.map((opt, idx) => `<button class="option" data-q="${idx}">${opt.text}</button>`).join("")}
      </div>
      <div class="feedback" data-feedback></div>
      <button class="nav-btn primary-btn" data-next style="margin-top:12px;">Siguiente</button>
    `;
    bindQuizHelpToggle(box.querySelector(".quiz-question-head"));
    const feedback = box.querySelector("[data-feedback]");
    const next = box.querySelector("[data-next]");
    next.disabled = true;

    box.querySelectorAll("[data-q]").forEach((button) => {
      button.addEventListener("click", () => {
        const idx = Number(button.dataset.q);
        const option = shuffled[idx];
        const correct = option.originalIndex === question.correct;
        button.classList.add(correct ? "correct" : "wrong");
        if (!correct) {
          const okIdx = shuffled.findIndex((opt) => opt.originalIndex === question.correct);
          const okBtn = box.querySelector(`[data-q="${okIdx}"]`);
          if (okBtn) okBtn.classList.add("correct");
        }
        box.querySelectorAll("[data-q]").forEach((btn) => (btn.disabled = true));
        showFeedback(feedback, correct, question.explanation);
        slotHandleAnswer(correct, correct ? 1 : 0, button);
        completeStep();
        saveClassScore(classId);
        next.disabled = false;
      });
    });

    next.addEventListener("click", () => {
      currentIndex += 1;
      render();
    });
    slotEnhanceControls(box);
  }

  render();
}

function initScenario(classId, data) {
  const box = document.querySelector("[data-scenario]");
  if (!box) return;

  if (classActivityState.scenario) {
    box.innerHTML = `<p class="game-prompt">Escenario completado. Puntaje actual: <strong>${currentScore}</strong>/${currentMaxScore}.</p>`;
    return;
  }

  const hintText = getScenarioHint(classId, data.scenario);
  box.innerHTML = `
    ${activityHelpHtml(hintText)}
    <div class="scenario-question-head">
      <p class="scenario-text">${data.scenario.text}</p>
    </div>
    <div class="options">
      ${data.scenario.options.map((opt, idx) => `<button class="option" data-s="${idx}">${opt.text}</button>`).join("")}
    </div>
    <div class="feedback" data-feedback></div>
  `;
  bindActivityHelp(box);
  const feedback = box.querySelector("[data-feedback]");
  let answered = false;
  box.querySelectorAll("[data-s]").forEach((button) => {
    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      const option = data.scenario.options[Number(button.dataset.s)];
      const correct = option.points > 0;
      button.classList.add(correct ? "correct" : "wrong");
      if (!correct) {
        const okIdx = data.scenario.options.findIndex((opt) => opt.points > 0);
        const okBtn = box.querySelector(`[data-s="${okIdx}"]`);
        if (okBtn) okBtn.classList.add("correct");
      }
      box.querySelectorAll("[data-s]").forEach((btn) => (btn.disabled = true));
      showFeedback(feedback, correct, option.result);
      slotHandleAnswer(correct, option.points > 0 ? option.points : 0, button);
      completeStep();
      markActivityDone("scenario");
      saveClassScore(classId);
    });
  });
  slotEnhanceControls(box);
}

function initSpecialGame(classId, data) {
  const box = document.querySelector("[data-special-game]");
  if (!box) return;
  if (classActivityState.game) {
    box.innerHTML = `<p class="game-prompt">Juego de refuerzo completado.</p>`;
    return;
  }
  if (data.game.type === "identify") return renderIdentify(box, classId, data.game);
  if (data.game.type === "truefalse") return renderTrueFalse(box, classId, data.game);
  if (data.game.type === "sort") return renderSort(box, classId, data.game);
  if (data.game.type === "matchcolor") return renderMatchColor(box, classId, data.game);
}

function renderIdentify(box, classId, game) {
  const correctNeeded = game.items.filter((item) => item.correct).length;
  const hintText = getGameHint(classId, game);
  box.innerHTML = `
    ${activityHelpHtml(hintText)}
    <p class="game-prompt">${game.prompt}</p>
    <p class="muted identify-hint">Selecciona exactamente <strong>${correctNeeded}</strong> opciones correctas. Si marcas una incorrecta, pierdes este reto.</p>
    <div class="mini-grid">
      ${game.items.map((item, idx) => `<button class="option" data-i="${idx}">${item.text}</button>`).join("")}
    </div>
    <div class="feedback" data-feedback></div>
  `;
  bindActivityHelp(box);
  const feedback = box.querySelector("[data-feedback]");
  let correctHits = 0;
  let stepDone = false;

  function lockGame() {
    box.querySelectorAll("[data-i]").forEach((btn) => {
      btn.disabled = true;
    });
  }

  function finishGameSuccess() {
    if (stepDone) return;
    stepDone = true;
    lockGame();
    showFeedback(
      feedback,
      true,
      `Excelente. Identificaste los ${correctNeeded} elementos correctos sin errores.`,
    );
    completeStep();
    markActivityDone("game");
    saveClassScore(classId);
  }

  game.items.forEach((item, idx) => {
    box.querySelector(`[data-i="${idx}"]`).addEventListener("click", (event) => {
      const button = event.currentTarget;
      if (button.disabled || stepDone) return;

      if (!item.correct) {
        button.classList.add("wrong");
        button.disabled = true;
        showFeedback(feedback, false, item.explanation);
        slotHandleAnswer(false, 0, button);
        failIdentifyEvaluation(classId, item.explanation);
        stepDone = true;
        return;
      }

      button.classList.add("correct");
      button.disabled = true;
      showFeedback(feedback, true, item.explanation);
      slotHandleAnswer(true, 1, button);
      correctHits += 1;
      if (correctHits >= correctNeeded) {
        finishGameSuccess();
      } else {
        saveClassScore(classId);
      }
    });
  });
  slotEnhanceControls(box);
}

function renderTrueFalse(box, classId, game) {
  const hintText = getGameHint(classId, game);
  box.innerHTML = `
    ${activityHelpHtml(hintText)}
    <p class="game-prompt">${game.prompt}</p>
    <div class="options">
      ${game.statements.map((s, idx) => `
        <div class="tf-row">
          <strong>${s.text}</strong>
          <div class="pill-row" style="margin-top:8px;">
            <button class="option" data-tf="${idx}" data-val="true">Verdadero</button>
            <button class="option" data-tf="${idx}" data-val="false">Falso</button>
          </div>
        </div>
      `).join("")}
    </div>
    <div class="feedback" data-feedback></div>
  `;
  bindActivityHelp(box);
  const feedback = box.querySelector("[data-feedback]");
  let answeredCount = 0;
  let stepDone = false;
  const total = game.statements.length;

  box.querySelectorAll("[data-tf]").forEach((button) => {
    button.addEventListener("click", () => {
      const idx = Number(button.dataset.tf);
      const statement = game.statements[idx];
      const value = button.dataset.val === "true";
      const correct = value === statement.correct;
      const row = button.closest(".tf-row");
      if (row.dataset.done) return;
      row.dataset.done = "true";
      button.classList.add(correct ? "correct" : "wrong");
      row.querySelectorAll("button").forEach((btn) => (btn.disabled = true));
      showFeedback(feedback, correct, statement.explanation);
      slotHandleAnswer(correct, correct ? 1 : 0, button);
      answeredCount += 1;
      if (!stepDone && answeredCount >= total) {
        stepDone = true;
        completeStep();
        markActivityDone("game");
      }
      saveClassScore(classId);
    });
  });
  slotEnhanceControls(box);
}

function renderSort(box, classId, game) {
  let steps = shuffle(game.steps);
  let solved = false;
  const hintText = getGameHint(classId, game);

  function draw() {
    box.innerHTML = `
      ${activityHelpHtml(hintText)}
      <p class="game-prompt">${game.prompt}</p>
      ${game.reference ? `<p class="muted identify-hint">${game.reference}</p>` : ""}
      <ul class="sort-list">
        ${steps.map((step, idx) => `
          <li class="sort-item">
            <span>${idx + 1}. ${step}</span>
            <div class="pill-row">
              <button class="option" data-up="${idx}">↑</button>
              <button class="option" data-down="${idx}">↓</button>
            </div>
          </li>
        `).join("")}
      </ul>
      <button class="nav-btn primary-btn" data-check>Comprobar orden</button>
      <div class="feedback" data-feedback></div>
    `;
    bindActivityHelp(box);
    const feedback = box.querySelector("[data-feedback]");

    box.querySelectorAll("[data-up]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.up);
        if (i === 0) return;
        [steps[i - 1], steps[i]] = [steps[i], steps[i - 1]];
        draw();
      });
    });
    box.querySelectorAll("[data-down]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.down);
        if (i === steps.length - 1) return;
        [steps[i + 1], steps[i]] = [steps[i], steps[i + 1]];
        draw();
      });
    });
    box.querySelector("[data-check]").addEventListener("click", () => {
      const correct = steps.every((step, idx) => step === game.steps[idx]);
      const checkBtn = box.querySelector("[data-check]");
      const wrongIndex = steps.findIndex((step, idx) => step !== game.steps[idx]);
      showFeedback(
        feedback,
        correct,
        correct
          ? "Excelente, secuencia correcta."
          : wrongIndex >= 0
            ? `Revisa el paso ${wrongIndex + 1}. Consulta la tarjeta de contenido indicada arriba y vuelve a intentar.`
            : "Revisa el orden segun el contenido del modulo y vuelve a intentar.",
      );
      if (correct && !solved) {
        solved = true;
        slotHandleAnswer(true, game.steps.length, checkBtn);
        completeStep();
        markActivityDone("game");
        checkBtn.disabled = true;
      } else if (!correct) {
        slotHandleAnswer(false, 0, checkBtn);
      }
      saveClassScore(classId);
    });
    slotEnhanceControls(box);
  }
  draw();
}

function renderMatchColor(box, classId, game) {
  const hintText = getGameHint(classId, game);
  const selectLabel = game.selectLabel || "Selecciona la opcion";
  box.innerHTML = `
    ${activityHelpHtml(hintText)}
    <p class="game-prompt">${game.prompt}</p>
    <div class="match-grid">
      ${game.pairs.map((pair, idx) => `
        <label class="match-row">
          <strong>${pair.situation}</strong>
          <select data-m="${idx}">
            <option value="">${selectLabel}</option>
            ${game.colors.map((c) => `<option value="${c}">${c}</option>`).join("")}
          </select>
        </label>
      `).join("")}
    </div>
    <button class="nav-btn primary-btn" data-check>Comprobar</button>
    <div class="feedback" data-feedback></div>
  `;
  bindActivityHelp(box);
  const feedback = box.querySelector("[data-feedback]");
  let solved = false;
  box.querySelector("[data-check]").addEventListener("click", () => {
    let allCorrect = true;
    let hits = 0;
    game.pairs.forEach((pair, idx) => {
      const sel = box.querySelector(`[data-m="${idx}"]`);
      sel.classList.remove("correct", "wrong");
      if (sel.value === pair.color) {
        sel.classList.add("correct");
        hits += 1;
      } else {
        sel.classList.add("wrong");
        allCorrect = false;
      }
    });
    const checkBtn = box.querySelector("[data-check]");
    showFeedback(feedback, allCorrect, allCorrect ? "Asociaciones correctas." : `Aciertos: ${hits}/${game.pairs.length}. Revisa las asociaciones.`);
    if (allCorrect && !solved) {
      solved = true;
      slotHandleAnswer(true, game.pairs.length, checkBtn);
      completeStep();
      markActivityDone("game");
      checkBtn.disabled = true;
    } else if (!allCorrect) {
      slotHandleAnswer(false, 0, checkBtn);
    }
    saveClassScore(classId);
  });
  slotEnhanceControls(box);
}

function sessionKey(classId) {
  return `${STORAGE_PREFIX}-${classId}-session`;
}

function persistClassSession(classId) {
  try {
    const saved = savedClassPercent(classId);
    storageSet(
      sessionKey(classId),
      JSON.stringify({
        currentScore,
        currentMaxScore,
        currentStreak,
        bestStreak,
        correctCount,
        wrongCount,
        stepsCompleted,
        stepsTotal,
        quizDone: classActivityState.quiz,
        scenarioDone: classActivityState.scenario,
        gameDone: classActivityState.game,
        savedPercent: Math.max(
          saved,
          currentMaxScore ? Math.round((currentScore / currentMaxScore) * 100) : 0,
        ),
      }),
    );
  } catch (_e) {
    /* ignore */
  }
}

function savedClassPercent(classId) {
  try {
    return Number(storageGet(`${STORAGE_PREFIX}-${classId}`, 0) || 0);
  } catch (_e) {
    return 0;
  }
}

function hydrateHudFromSavedPercent(classId) {
  const saved = savedClassPercent(classId);
  if (saved <= 0) return;
  updateSavedPercentLabel(saved);
}

function restoreClassSession(classId) {
  try {
    const raw = storageGet(sessionKey(classId));
    if (raw) {
      const s = JSON.parse(raw);
      if (s && typeof s === "object") {
        if (Number(s.currentMaxScore) > 0) currentMaxScore = Number(s.currentMaxScore);
        if (Number(s.stepsTotal) > 0) stepsTotal = Number(s.stepsTotal);
        currentScore = Math.min(Number(s.currentScore) || 0, currentMaxScore);
        currentStreak = Number(s.currentStreak) || 0;
        bestStreak = Number(s.bestStreak) || 0;
        correctCount = Number(s.correctCount) || 0;
        wrongCount = Number(s.wrongCount) || 0;
        stepsCompleted = Math.min(Number(s.stepsCompleted) || 0, stepsTotal);
        if (s.quizDone) classActivityState.quiz = true;
        if (s.scenarioDone) classActivityState.scenario = true;
        if (s.gameDone) classActivityState.game = true;
        hudDisplayedScore = currentScore;
      }
    }
  } catch (_e) {
    /* ignore */
  }
  hydrateHudFromSavedPercent(classId);
}

function updateSavedPercentLabel(saved) {
  if (!saved) return;
  let el = document.querySelector("[data-hud-saved-best]");
  if (!el) {
    const label = document.querySelector("[data-hud-progress-label]");
    if (!label) return;
    el = document.createElement("p");
    el.className = "muted";
    el.dataset.hudSavedBest = "";
    el.style.marginTop = "6px";
    label.after(el);
  }
  el.textContent = `Mejor resultado guardado: ${saved}%`;
}

const ARGO_FINAL_MAX_PTS = 45;

function readAllClassProgress() {
  const clases = CLASS_KEYS.map((key) => {
    let pct = 0;
    try {
      pct = Number(storageGet(`${STORAGE_PREFIX}-${key}`, 0) || 0);
    } catch (_e) {
      pct = 0;
    }
    return {
      numero: Number(key),
      pct,
      aprobada: isClassApproved(key),
    };
  });
  const pctCompletitud = CLASS_KEYS.length
    ? Math.round(clases.reduce((sum, c) => sum + c.pct, 0) / CLASS_KEYS.length)
    : 0;
  let notaEval = null;
  let finalPts = 0;
  try {
    finalPts = Number(storageGet(`${STORAGE_PREFIX}-final`, 0) || 0);
    if (finalPts > 0) {
      notaEval = Math.min(100, Math.round((finalPts / ARGO_FINAL_MAX_PTS) * 100));
    }
  } catch (_e) {
    notaEval = null;
    finalPts = 0;
  }
  return { clases, pctCompletitud, notaEval, finalPts };
}

function buildArgoProgressBody(payload) {
  const body = {
    pctCompletitud: payload.pctCompletitud,
    clases: payload.clases,
    curso: COURSE_PROGRESS_VERSION,
  };
  if (payload.notaEval != null) {
    body.notaEval = payload.notaEval;
    body.evaluacionFinal = true;
    body.evaluacionAprobada = payload.finalPts >= FINAL_PASS_SCORE;
  }
  return body;
}

/** Envía progreso al portal ARGO (iframe). Complementa argo-bridge.js */
function pushToArgo(classId, classPercent) {
  try {
    if (!window.ARGO || !window.ARGO.reportProgress) return;
    if (!window.ARGO.ready || !window.ARGO.ready()) return;

    const payload = readAllClassProgress();
    if (classId != null && CLASS_KEYS.includes(String(classId))) {
      const num = Number(classId);
      const p = Number(classPercent) || 0;
      const row = payload.clases.find((c) => c.numero === num);
      if (row) {
        row.pct = Math.max(row.pct, p);
        row.aprobada = row.pct >= CLASS_PASS_PERCENT;
      }
      payload.pctCompletitud = CLASS_KEYS.length
        ? Math.round(payload.clases.reduce((sum, c) => sum + c.pct, 0) / CLASS_KEYS.length)
        : 0;
    }

    window.ARGO.reportProgress(buildArgoProgressBody(payload)).catch(function () {});
  } catch (_e) {
    /* API no disponible */
  }
}

function syncProgressToArgo() {
  const hasClassProgress = CLASS_KEYS.some((key) => classScorePercent(key) > 0);
  const finalPts = Number(storageGet(`${STORAGE_PREFIX}-final`, 0) || 0);
  if (!hasClassProgress && finalPts <= 0) return;
  pushToArgo(null, null);
}

function saveClassScore(classId) {
  const percent = currentMaxScore
    ? Math.round((Number.isFinite(currentScore) ? currentScore : 0) / currentMaxScore * 100)
    : 0;
  const previous = Number(storageGet(`${STORAGE_PREFIX}-${classId}`, 0) || 0);
  const bestPercent = Math.max(previous, percent);

  persistClassSession(classId);
  storageSet(`${STORAGE_PREFIX}-${classId}`, bestPercent);
  updateHomeDashboard();
  updateSavedPercentLabel(bestPercent);

  const classComplete = stepsTotal > 0 && stepsCompleted >= stepsTotal;
  const evalFailed = document.body.dataset.evalFailed === "1";
  if (classComplete && !evalFailed) {
    storageSet(`${STORAGE_PREFIX}-${classId}-complete`, "1");
    pushToArgo(classId, bestPercent);
  }

  applyProgressGates();

  if (classComplete && !evalFailed && !document.body.dataset.classFinished) {
    document.body.dataset.classFinished = "true";
    showClassResultModal(percent);
  }

  updateClassRestartVisibility(classId);
}

function showClassResultModal(percent) {
  const passed = percent >= CLASS_PASS_PERCENT;
  const pageType = String(document.body.dataset.pageType || "");
  const pageIndex = CLASS_KEYS.indexOf(pageType);
  const nextKey = pageIndex >= 0 && pageIndex < CLASS_KEYS.length - 1 ? CLASS_KEYS[pageIndex + 1] : null;
  const nextLessonId =
    nextKey && typeof FIRST_LESSON_OF_MODULE !== "undefined" && FIRST_LESSON_OF_MODULE[nextKey]
      ? FIRST_LESSON_OF_MODULE[nextKey]
      : nextKey;
  const nextHref = nextKey ? `./clase${nextLessonId}.html` : "./evaluacion-final.html";
  const nextLabel = nextKey ? `Modulo ${nextKey}` : "Evaluacion final";
  const overlay = document.createElement("div");
  overlay.className = "result-modal";
  overlay.innerHTML = `
    <article class="result-card ${passed ? "passed jackpot-win" : "failed"}">
      <div class="result-effect">
        ${passed
          ? '<span></span><span></span><span></span><span></span><span></span><span></span>'
          : '<span class="warning-pulse">!</span>'}
      </div>
      ${passed ? buildJackpotReels("7") : ""}
      <span class="eyebrow">${passed ? "JACKPOT · Modulo aprobado" : "Sigue practicando"}</span>
      <div class="result-icon">${passed ? "★" : "!"}</div>
      <h2>${passed ? "¡BIG WIN! Puedes avanzar" : "Refuerza este modulo"}</h2>
      <p class="score-number">${percent}%</p>
      <p>${passed
        ? `Alcanzaste el minimo de ${CLASS_PASS_PERCENT}%. Ya puedes continuar con el siguiente modulo.`
        : `Necesitas al menos ${CLASS_PASS_PERCENT}% para desbloquear el siguiente modulo. Repasa el contenido e intenta de nuevo.`}</p>
      <div class="result-actions">
        ${passed ? `<a class="nav-btn primary-btn slot-lever-btn" href="${nextHref}">Continuar: ${nextLabel}</a>` : ""}
        ${passed ? "" : `<button class="nav-btn primary-btn slot-lever-btn" data-restart-class>Reiniciar evaluacion</button>`}
        <button class="nav-btn warning-btn slot-lever-btn" data-close>Revisar modulo</button>
        <a class="nav-btn warning-btn" href="./index.html">Inicio</a>
      </div>
    </article>
  `;
  document.body.appendChild(overlay);
  if (passed) slotBanner("JACKPOT · MODULO APROBADO", "multiplier");
  const restartBtn = overlay.querySelector("[data-restart-class]");
  if (restartBtn) {
    restartBtn.addEventListener("click", () => showRestartConfirmModal(pageType));
  }
  overlay.querySelector("[data-close]").addEventListener("click", () => {
    delete document.body.dataset.classFinished;
    overlay.remove();
    updateClassRestartVisibility(pageType);
  });
  applyProgressGates();
}

function initFinalEvaluation() {
  const diceStage = document.querySelector("[data-dice-stage]");
  const spinButton = document.querySelector("[data-spin]");
  if (!diceStage && !spinButton) return;

  initFinalEvaluationHelp();
  initEvaluationAssistantPause();

  const categories = ["Marco legal, vehículo, documentos y obligaciones","SGA, ONU, HDS, etiquetas y segregación","Divisiones 1.1 a 1.6, embalaje y emergencias","Gases comprimidos, licuados y tóxicos","Punto de inflamación, cisternas, cargue","Divisiones 4.1, 4.2 y 4.3","Oxidantes, peróxidos, tóxicos e infecciosas","Radioprotección, ácidos, bases","MP varias, ambiente, operación integrada","Protocolos, SCI, respuesta coordinada y cierre del curso"];
  const DIE_FACE_ROTATION = {
    1: { x: 0, y: 0 },
    2: { x: 0, y: -90 },
    3: { x: -90, y: 0 },
    4: { x: 90, y: 0 },
    5: { x: 0, y: 90 },
    6: { x: 0, y: 180 },
  };
  function dieSvg(markup) {
    return `<svg class="die-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${markup}</svg>`;
  }

  const DIE_LABELS = [
    { label: "General", sub: "01", tone: "1", icon: dieSvg('<path fill="currentColor" d="M4 4h16v3H4V4zm0 5h16v11H4V9zm3 2v2h10v-2H7z"/>') },
    { label: "SGA", sub: "02", tone: "2", icon: dieSvg('<path fill="currentColor" d="M12 2 22 20.2H2L12 2zm0 6.4c-.5 0-.9.4-.9.9v4.4c0 .5.4.9.9.9s.9-.4.9-.9V9.3c0-.5-.4-.9-.9-.9z"/>') },
    { label: "Explos.", sub: "03", tone: "3", icon: dieSvg('<path fill="currentColor" d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/>') },
    { label: "Gases", sub: "04", tone: "4", icon: dieSvg('<path fill="currentColor" d="M11 3h2v6h-2V3zM5.2 8.4c2-.8 4.2-.4 5.8.8V20c-2.2.2-5.2-1-6.4-4.2-1-2.6-.4-5.8.6-7.4z"/>') },
    { label: "Liquidos", sub: "05", tone: "5", icon: dieSvg('<path fill="currentColor" d="M12 3c-2 2-4 4.4-4 7.2 0 2.8 1.8 4.8 4 4.8s4-2 4-4.8C16 7.4 14 5 12 3z"/>') },
    { label: "Solidos", sub: "06", tone: "6", icon: dieSvg('<path fill="currentColor" d="M4 8h16v12H4V8zm2 2v8h12v-8H6z"/>') },
    { label: "Toxicos", sub: "07", tone: "7", icon: dieSvg('<path fill="currentColor" d="M12 2C8 6 6 9 6 12a6 6 0 1 0 12 0c0-3-2-6-6-10z"/>') },
    { label: "Radio/Corr", sub: "08", tone: "8", icon: dieSvg('<path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>') },
    { label: "Emerg.", sub: "09", tone: "9", icon: dieSvg('<path fill="currentColor" d="M12 2 1 21h22L12 2zm0 6.5c.8 0 1.5.7 1.5 1.5v4.5c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5V10c0-.8.7-1.5 1.5-1.5zM12 18a1.25 1.25 0 1 0 0-2.5A1.25 1.25 0 0 0 12 18z"/>') },
  ];
  const tipsByCategory = {
  "Marco legal, vehículo, documentos y obligaciones": "Repasa Modulo 1: Marco legal, vehículo, documentos y obligaciones.",
  "SGA, ONU, HDS, etiquetas y segregación": "Repasa Modulo 2: SGA, ONU, HDS, etiquetas y segregación.",
  "Divisiones 1.1 a 1.6, embalaje y emergencias": "Repasa Modulo 3: Divisiones 1.",
  "Gases comprimidos, licuados y tóxicos": "Repasa Modulo 4: Gases comprimidos, licuados y tóxicos.",
  "Punto de inflamación, cisternas, cargue": "Repasa Modulo 5: Punto de inflamación, cisternas, cargue.",
  "Divisiones 4.1, 4.2 y 4.3": "Repasa Modulo 6: Divisiones 4.",
  "Oxidantes, peróxidos, tóxicos e infecciosas": "Repasa Modulo 7: Oxidantes, peróxidos, tóxicos e infecciosas.",
  "Radioprotección, ácidos, bases": "Repasa Modulo 8: Radioprotección, ácidos, bases.",
  "MP varias, ambiente, operación integrada": "Repasa Modulo 9: MP varias, ambiente, operación integrada.",
  "Protocolos, SCI, respuesta coordinada y cierre del curso": "Repasa Modulo 10: Protocolos, SCI, respuesta coordinada y cierre del curso."
};

  let finalScore = 0;
  let finalCorrect = 0;
  let finalWrong = 0;
  let finalStreak = 0;
  let finalBestStreak = 0;
  let answered = 0;
  const finalGoal = 15;
  const passingScore = 22;
  let questionPending = false;
  let modalShown = false;
  const usedQuestions = new Set();

  const scoreLabel = document.querySelector("[data-final-score]");
  const correctLabel = document.querySelector("[data-final-correct]");
  const wrongLabel = document.querySelector("[data-final-wrong]");
  const streakLabel = document.querySelector("[data-final-streak]");
  const levelLabel = document.querySelector("[data-final-level]");
  const fill = document.querySelector("[data-final-progress-fill]");
  const label = document.querySelector("[data-final-progress-label]");
  const tipBox = document.querySelector("[data-final-tip]");
  const questionBox = document.querySelector("[data-final-question]");
  const history = document.querySelector("[data-history]");
  const diceResult = document.querySelector("[data-dice-result]");
  const reducedDiceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rolling = false;
  const dieAngle = { x: 0, y: 0 };

  function updateFinalHud(animate = false) {
    const safeFinalScore = Number.isFinite(finalScore) ? finalScore : 0;
    if (scoreLabel) {
      scoreLabel.classList.add("slot-credits");
      if (animate) {
        slotAnimateValue(scoreLabel, hudDisplayedFinalScore, safeFinalScore, String);
        hudDisplayedFinalScore = safeFinalScore;
      } else {
        scoreLabel.textContent = String(safeFinalScore);
        hudDisplayedFinalScore = safeFinalScore;
      }
    }
    if (correctLabel) correctLabel.textContent = String(finalCorrect);
    if (wrongLabel) wrongLabel.textContent = String(finalWrong);
    if (streakLabel) {
      if (animate) streakLabel.classList.add("slot-counter-pop");
      streakLabel.textContent = String(finalBestStreak);
      if (animate) window.setTimeout(() => streakLabel.classList.remove("slot-counter-pop"), 600);
    }
    if (levelLabel) {
      let level = "Aprendiz";
      if (finalScore >= passingScore) level = "Conductor MP certificado";
      else if (finalScore >= 14) level = "Operador logístico responsable";
      else if (finalScore >= 6) level = "Aprendiz en formacion";
      levelLabel.textContent = level;
    }
    const progress = Math.min(answered / finalGoal, 1);
    const progressPercent = Math.round(progress * 100);
    if (fill) fill.style.width = `${progressPercent}%`;
    if (label) label.textContent = `${Math.min(answered, finalGoal)}/${finalGoal} retos`;
    updatePaylineSymbols(progressPercent);
  }

  function applyTopicToFace(faceEl, topic) {
    if (!faceEl || !topic) return;
    faceEl.dataset.tone = topic.tone;
    const icon = faceEl.querySelector(".die-topic__icon");
    const mod = faceEl.querySelector(".die-topic__mod");
    const name = faceEl.querySelector(".die-topic__name");
    if (icon) icon.innerHTML = topic.icon;
    if (mod) mod.textContent = topic.sub;
    if (name) name.textContent = topic.label;
  }

  function dieFaceMarkup(face, topic) {
    const item = topic || DIE_LABELS[face - 1];
    return `<span class="die-face die-face--${face}" data-tone="${item.tone}">
      <span class="die-topic">
        <span class="die-topic__icon">${item.icon}</span>
        <span class="die-topic__name">${item.label}</span>
        <span class="die-topic__mod">${item.sub}</span>
      </span>
    </span>`;
  }

  function paintDieFaces(topics) {
    const die = diceStage?.querySelector("[data-die]");
    if (!die) return;
    die.querySelectorAll(".die-face").forEach((faceEl, index) => {
      applyTopicToFace(faceEl, topics[index] || DIE_LABELS[index]);
    });
  }

  function buildDice() {
    if (!diceStage || diceStage.dataset.ready === "1") return;
    diceStage.innerHTML = `
      <div class="die-shadow" aria-hidden="true"></div>
      <div class="die-tilt is-winner" data-die-tilt="0">
        <div class="die die--casino" data-die="0">
          ${[1, 2, 3, 4, 5, 6].map((face) => dieFaceMarkup(face, DIE_LABELS[face - 1])).join("")}
        </div>
      </div>
    `;
    diceStage.dataset.ready = "1";
    applyDieTransforms();
  }

  function applyDieTransforms() {
    const die = diceStage?.querySelector("[data-die]");
    if (!die) return;
    die.style.transform = `rotateX(${dieAngle.x}deg) rotateY(${dieAngle.y}deg)`;
  }

  function topicsForRoll(winnerIndex, landingFace) {
    const others = DIE_LABELS
      .map((item, index) => ({ item, index }))
      .filter((entry) => entry.index !== winnerIndex);
    const shuffledOthers = shuffle(others).slice(0, 5);
    const faces = new Array(6);
    faces[landingFace - 1] = DIE_LABELS[winnerIndex];
    let cursor = 0;
    for (let i = 0; i < 6; i += 1) {
      if (i === landingFace - 1) continue;
      faces[i] = shuffledOthers[cursor].item;
      cursor += 1;
    }
    return faces;
  }

  function setDiceResultText(text) {
    if (diceResult) diceResult.textContent = text;
  }

  function clearChosenFace() {
    diceStage?.querySelectorAll(".die-face.is-chosen").forEach((faceEl) => {
      faceEl.classList.remove("is-chosen");
    });
  }

  function markChosenFace(faceNumber) {
    clearChosenFace();
    const faceEl = diceStage?.querySelector(`.die-face--${faceNumber}`);
    if (faceEl) faceEl.classList.add("is-chosen");
  }

  function pickCategory(category, landingFace) {
    const moduleNumber = String(categories.indexOf(category) + 1).padStart(2, "0");
    questionPending = true;
    diceStage?.querySelector(".die-tilt")?.classList.add("is-winner");
    diceStage?.querySelector("[data-die]")?.classList.add("die--winner");
    if (landingFace) markChosenFace(landingFace);
    setDiceResultText(`Modulo ${moduleNumber} · ${category}`);
    renderFinalQuestion(category);
  }

  function nextSpinAngle(currentDeg, targetBase, extraTurns) {
    let next = targetBase + 360 * extraTurns;
    while (next <= currentDeg + 20) next += 360;
    return next;
  }

  function spin() {
    if (rolling || questionPending || answered >= finalGoal) return;
    rolling = true;
    if (spinButton) spinButton.disabled = true;
    slotPullLever(spinButton);
    diceStage?.querySelector(".die-tilt")?.classList.remove("is-winner");
    diceStage?.querySelector("[data-die]")?.classList.remove("die--winner");
    clearChosenFace();
    diceStage?.closest(".casino-table")?.classList.add("is-rolling");
    setDiceResultText("El dado esta girando...");

    const categoryIndex = Math.floor(Math.random() * categories.length);
    const landingFace = 1 + Math.floor(Math.random() * 6);
    paintDieFaces(topicsForRoll(categoryIndex, landingFace));

    const duration = reducedDiceMotion ? 80 : 1100;
    const target = DIE_FACE_ROTATION[landingFace];
    dieAngle.x = nextSpinAngle(dieAngle.x, target.x, reducedDiceMotion ? 0 : 2 + Math.floor(Math.random() * 2));
    dieAngle.y = nextSpinAngle(dieAngle.y, target.y, reducedDiceMotion ? 0 : 3 + Math.floor(Math.random() * 2));

    const die = diceStage?.querySelector("[data-die]");
    if (die) die.style.transitionDuration = `${duration}ms`;
    applyDieTransforms();

    window.setTimeout(() => {
      rolling = false;
      diceStage?.closest(".casino-table")?.classList.remove("is-rolling");
      pickCategory(categories[categoryIndex], landingFace);
      if (spinButton) spinButton.disabled = questionPending || answered >= finalGoal;
    }, duration + 80);
  }

  function renderFinalQuestion(category) {
    const pool = finalQuestions.filter((q) => q.category === category);
    const available = pool.filter((q) => !usedQuestions.has(q.text));
    const candidates = available.length ? available : pool;
    const question = candidates[Math.floor(Math.random() * candidates.length)];
    const shuffled = shuffleQuestionOptions(question);

    const hintText = getFinalQuestionHint(question);
    const helpBlock = buildQuizHelpMarkup(hintText);
    questionBox.innerHTML = `
      <span class="eyebrow">${category}</span>
      <div class="quiz-question-head">
        <p class="question-text">${question.text}</p>
        ${helpBlock}
      </div>
      <div class="options">
        ${shuffled.map((opt, idx) => `<button class="option" data-f="${idx}">${opt.text}</button>`).join("")}
      </div>
      <div class="feedback" data-feedback></div>
    `;
    bindQuizHelpToggle(questionBox.querySelector(".quiz-question-head"));
    const feedback = questionBox.querySelector("[data-feedback]");

    questionBox.querySelectorAll("[data-f]").forEach((button) => {
      button.addEventListener("click", () => {
        const idx = Number(button.dataset.f);
        const correct = shuffled[idx].originalIndex === question.correct;
        questionBox.querySelectorAll("[data-f]").forEach((b) => (b.disabled = true));
        button.classList.add(correct ? "correct" : "wrong");
        if (!correct) {
          const okIdx = shuffled.findIndex((o) => o.originalIndex === question.correct);
          const okBtn = questionBox.querySelector(`[data-f="${okIdx}"]`);
          if (okBtn) okBtn.classList.add("correct");
        }
        const prevFinalStreak = finalStreak;
        const gainedPoints = correct ? (finalStreak >= 2 ? 3 : 2) : 0;
        showFeedback(feedback, correct, correct ? `+${gainedPoints} puntos. ¡Sigue asi!` : tipsByCategory[category]);
        questionPending = false;
        answered += 1;
        usedQuestions.add(question.text);
        if (correct) {
          finalCorrect += 1;
          finalStreak += 1;
          finalBestStreak = Math.max(finalBestStreak, finalStreak);
          finalScore += gainedPoints;
          slotPlayMini({ win: true, points: gainedPoints });
          slotFloatPoints(button, `+${gainedPoints}`);
          if (finalStreak === 3) slotBanner("MULTIPLICADOR x3", "multiplier");
        } else {
          finalWrong += 1;
          finalStreak = 0;
          slotPlayMini({ win: false });
          slotBanner(
            prevFinalStreak >= 1 ? "¡CASI! Perdiste la racha" : "¡CASI! Sigue lanzando",
            "nearmiss"
          );
        }
        if (tipBox) tipBox.textContent = correct ? "Buena racha. Lanza de nuevo." : tipsByCategory[category];
        addHistory(history, category, question.text, correct);
        updateFinalHud(true);
        if (spinButton) spinButton.disabled = answered >= finalGoal;
        if (answered >= finalGoal) setTimeout(showFinalModal, 700);
      });
    });
    updateFinalHud();
    slotEnhanceControls(questionBox);
  }

  function showFinalModal() {
    if (modalShown) return;
    modalShown = true;
    const passed = finalScore >= passingScore;
    storageSet(`${STORAGE_PREFIX}-final`, finalScore);
    pushToArgo(null, null);
    const overlay = document.createElement("div");
    overlay.className = passed ? "result-modal result-modal--celebrate" : "result-modal";
    overlay.innerHTML = `
      <article class="result-card ${passed ? "passed jackpot-win result-card--course-complete" : "failed"}">
        <div class="result-effect">
          ${passed
            ? '<span></span><span></span><span></span><span></span><span></span><span></span>'
            : '<span class="warning-pulse">!</span>'}
        </div>
        ${passed ? buildJackpotReels("💎") : ""}
        <span class="eyebrow">${passed ? "CURSO COMPLETADO" : "Resultado final"}</span>
        <div class="result-icon">${passed ? "★" : "!"}</div>
        <h2>${passed ? "¡Felicitaciones! Aprobaste el curso de Transporte de Mercancias Peligrosas" : "Necesitas reforzar"}</h2>
        <p class="score-number">${finalScore} pts</p>
        <p>${passed
          ? "Dominaste los conceptos del curso. Activa siempre el NUSE 123 y aplica lo aprendido."
          : "No alcanzaste los " + passingScore + " pts. Repasa los modulos y vuelve a lanzar el dado."}</p>
        ${passed ? '<p class="celebration-tagline">Celebracion desbloqueada</p>' : ""}
        <div class="result-actions">
          <button class="nav-btn primary-btn slot-lever-btn" data-restart>Repetir evaluacion</button>
          <a class="nav-btn warning-btn" href="./index.html">Volver al inicio</a>
        </div>
      </article>
    `;
    document.body.appendChild(overlay);
    if (passed) {
      launchCourseCelebration();
      slotBanner("JACKPOT · CURSO COMPLETADO", "multiplier");
    }
    overlay.querySelector("[data-restart]").addEventListener("click", () => {
      stopCourseCelebration();
      location.reload();
    });
  }

  hudDisplayedFinalScore = 0;
  initSlotUi();
  buildDice();
  if (spinButton) spinButton.classList.add("slot-lever-btn");
  if (spinButton) spinButton.addEventListener("click", spin);
  updateFinalHud();
}

function addHistory(history, category, text, correct) {
  if (!history) return;
  if (history.children.length === 1 && history.children[0].textContent.includes("Aun no")) {
    history.innerHTML = "";
  }
  const item = document.createElement("div");
  item.className = `history-item ${correct ? "good" : "bad"}`;
  item.innerHTML = `<strong>${correct ? "Correcto" : "Revisa"}</strong> · ${category}: ${text}`;
  history.prepend(item);
}

document.addEventListener("DOMContentLoaded", bootApp);
if (document.readyState !== "loading") {
  bootApp();
}
