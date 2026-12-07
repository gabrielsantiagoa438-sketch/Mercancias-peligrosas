#!/usr/bin/env python3
"""Genera CONTENIDO_CURSO_MERCANCIAS_PELIGROSAS.md desde fuentes extraídas."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "CONTENIDO_CURSO_MERCANCIAS_PELIGROSAS.md"
EXTRACTS = Path(__file__).resolve().parent / "source-extracts"

IMG = {
    1: [
        ("assets/img/clase1/normatividad.jpeg", "Normativa de transporte de mercancías peligrosas"),
        ("assets/img/clase1/mercancias.jpeg", "Unidad de transporte de mercancías peligrosas"),
    ],
    2: [
        ("assets/img/clase2/clasificacion.jpeg", "Clasificación ONU de mercancías peligrosas"),
        ("assets/img/clase2/definicion.jpeg", "Sistema Globalmente Armonizado (SGA)"),
    ],
    3: [
        ("assets/img/clase3/explosivos.jpeg", "Clase 1 — Explosivos"),
    ],
    4: [
        ("assets/img/clase4/gas-clase2.png", "Clase 2 — Gases"),
    ],
    5: [
        ("assets/img/clase5/inflamable.jpeg", "Clase 3 — Líquidos inflamables"),
        ("assets/img/clase5/cisterna.jpeg", "Cisterna para transporte de líquidos inflamables"),
    ],
    6: [
        ("assets/img/clase6/solidos-inflamables.png", "Clase 4 — Sólidos inflamables"),
    ],
    7: [
        ("assets/img/clase7/comburente.jpeg", "Clase 5 — Sustancias comburentes"),
        ("assets/img/clase7/toxico.png", "Clase 6 — Sustancias tóxicas"),
    ],
    8: [
        ("assets/img/clase8/radioactiva.jpeg", "Clase 7 — Materiales radioactivos"),
        ("assets/img/clase8/corrosivo.png", "Clase 8 — Sustancias corrosivas"),
    ],
    9: [
        ("assets/img/clase9/emergencia.jpeg", "Atención de emergencias químicas"),
    ],
}


def img_block(path, label):
    return f"""> [IMAGEN]
> **Etiqueta:** {label}
> **Ruta:** `{path}`"""


def cards_to_md(cards):
    parts = []
    for i, (title, body) in enumerate(cards, 1):
        parts.append(f"### Card {i}: {title}\n\n{body.strip()}\n")
    return "\n".join(parts)


INTRO = [
    (
        "Presentación del curso",
        """**Transporte de Mercancías Peligrosas** de CEA SERVIAL COLOMBIA capacita a conductores, auxiliares y personal logístico en el manejo seguro de sustancias que pueden afectar la salud, la seguridad pública y el medio ambiente durante el transporte por carretera.

El curso básico obligatorio (20 horas) se alinea con el Decreto 1079 de 2015, las NTC colombianas (1692, 4532, 4435, 4702) y las Recomendaciones de la ONU para el transporte de mercancías peligrosas.

Formarse en este tema no es memorizar listas: es comprender la clasificación, la documentación, el etiquetado, las incompatibilidades y la respuesta ante emergencias para proteger vidas y el entorno.""",
    ),
    (
        "Mapa temático del curso",
        """Recorrido por los nueve módulos del programa:

1. **General** — Normativa, roles y requisitos del transporte
2. **SGA** — Clasificación, etiquetado y documentación de emergencia
3. **Clase 1** — Explosivos
4. **Clase 2** — Gases
5. **Clase 3** — Líquidos inflamables
6. **Clase 4** — Sólidos inflamables y reactivos al agua
7. **Clases 5 y 6** — Comburentes, tóxicos e infecciosas
8. **Clases 7 y 8** — Radioactivos y corrosivos
9. **Clase 9 y cierre** — Mercancías varias, emergencias y primeros auxilios""",
    ),
]

MODULES = {
    1: (
        "MÓDULO 1. CONOCIMIENTOS GENERALES DEL TRANSPORTE DE MERCANCÍAS PELIGROSAS",
        "6 Horas",
        [
            (
                "Marco normativo colombiano",
                """El transporte terrestre de mercancías peligrosas en Colombia se rige por la **Sección 8 del Capítulo 7, Título 1, Parte 2, Libro 2 del Decreto 1079 de 2015** y las **NTC** asociadas en su versión vigente.

Normas técnicas clave:
- **NTC 1692** — Transporte de mercancías peligrosas: definiciones, clasificación, etiquetado y rotulado
- **NTC 4532** — Tarjetas de emergencia para transporte
- **NTC 4435** — Hojas de datos de seguridad (HDS)
- **NTC 4702** — Embalaje y envase para transporte

El curso básico obligatorio tiene **20 horas**: 6 h conocimientos generales, 8 h formación específica y 6 h seguridad y emergencias.""",
            ),
            (
                "Definiciones esenciales",
                """**Manifiesto de carga:** documento que ampara el transporte ante las autoridades; el conductor debe portarlo durante todo el recorrido.

**Vehículo de carga:** autopropulsado o no, destinado al transporte de mercancías por carretera.

**Generador de la carga:** remitente o destinatario cuando acepta el contrato según el Código de Comercio.

**Mercancía peligrosa:** sustancia que por su naturaleza puede producir daños a la salud humana, animal o vegetal, a los bienes y/o al medio ambiente.""",
            ),
            (
                "Requisitos del vehículo y señalización",
                f"""El vehículo debe llevar **rótulos y placas** visibles en los cuatro costados, con número **ONU** y nombre técnico cuando aplique.

**Características técnicas:**
- Estado físico-mecánico y eléctrico óptimo
- Sistema eléctrico blindado
- Escape alejado del tanque de combustible y zona de carga
- Frenos, neumáticos y sujeción de carga en condiciones seguras
- Cisternas según NTC con válvulas de alivio y dispositivos de seguridad

{img_block(*IMG[1][0])}""",
            ),
            (
                "Equipo de seguridad a bordo",
                """**Extintores** del tipo y cantidad adecuados a la clase transportada, con revisión vigente.

**Kit de derrames:** absorbentes, neutralizantes, pala, escoba, bolsas.

**EPP:** guantes, gafas, chaleco reflectivo, botiquín.

**Señalización:** conos, triángulos o luces de emergencia.

**Herramientas básicas** para contingencias menores.""",
            ),
            (
                "Documentación obligatoria",
                """A bordo deben estar:
- Tarjeta de emergencia (NTC 4532)
- Hoja de seguridad (HDS/SDS)
- Manifiesto o remesa de transporte
- Licencia de conducción con categoría requerida
- Licencia de tránsito, RTM, SOAT vigentes
- Certificado del curso básico de mercancías peligrosas
- Registro nacional de transporte de MP cuando aplique""",
            ),
            (
                "Obligaciones del remitente",
                """El remitente/propietario de la carga debe:
- Entregar la mercancía correctamente embalada, etiquetada y rotulada
- Proporcionar información precisa sobre clasificación y riesgos
- Entregar documentación completa y legal
- Verificar que el vehículo sea adecuado para el tipo de carga
- Responder por información errónea o incompleta""",
            ),
            (
                "Obligaciones de la empresa transportadora",
                """La empresa debe:
- Contar con habilitación y permisos del Ministerio de Transporte
- Capacitar y certificar al personal
- Usar vehículos aprobados, equipados y señalizados
- Mantener plan de contingencia y emergencias actualizado
- Verificar documentación antes de transportar
- Respetar rutas y horarios autorizados
- Reportar incidentes de inmediato a las autoridades
- Contar con póliza de responsabilidad civil extracontractual""",
            ),
            (
                "Obligaciones del conductor",
                f"""El conductor es figura clave en la seguridad:
- Portar certificado del curso básico obligatorio (y carné radiológico si aplica)
- Inspeccionar el vehículo antes y durante el viaje
- Mantener rótulos UN y luces reflectivas limpios y legibles
- Portar toda la documentación exigida
- Respetar prohibición de transporte mixto con personas, animales o alimentos
- No estacionar en zonas residenciales o cerca de fuentes de ignición
- Cumplir límites de velocidad y condiciones de la vía

{img_block(*IMG[1][1])}""",
            ),
            (
                "Cultura de seguridad y valores",
                """CEA SERVIAL promueve una cultura basada en:
- **Motivación, valores y ética** en el servicio de transporte
- **Responsabilidad individual** y prevención de incidentes
- **Comunicación efectiva** y trabajo en equipo
- **Integridad y honestidad** en la declaración de la carga
- **Prudencia y prevención** ante riesgos previsibles
- **Solidaridad y compromiso social** en emergencias viales""",
            ),
            (
                "Sanciones y responsabilidad",
                """El incumplimiento de la normativa puede generar:
- Multas e inmovilización del vehículo
- Suspensión de la licencia de conducción
- Responsabilidad civil y penal por daños a terceros o al medio ambiente
- Responsabilidad del conductor, empresa, remitente y tenedor según su rol en la cadena logística""",
            ),
        ],
    ),
    2: (
        "MÓDULO 2. SGA, CLASIFICACIÓN, ETIQUETADO Y DOCUMENTACIÓN",
        "3 Horas",
        [
            (
                "Sistema Globalmente Armonizado (SGA)",
                f"""El **SGA** es un sistema internacional de la ONU que armoniza la **clasificación y etiquetado** de productos químicos en el lugar de trabajo y complementa la comunicación de riesgos en transporte.

Objetivos: manejo seguro, estandarización de símbolos y protección de salud y medio ambiente.

Instrumentos de comunicación:
1. **Hoja de Datos de Seguridad (HDS/FDS)**
2. **Etiquetas** en envases con pictogramas, palabra de advertencia y frases H/P

{img_block(*IMG[2][1])}""",
            ),
            (
                "Criterios de peligrosidad",
                """Una sustancia es peligrosa según criterios como:
- **Toxicidad** — efectos letales o acumulativos
- **Patogenicidad** — agentes infecciosos
- **Radiactividad** — emisión ionizante
- **Inflamabilidad** — combustión por elevación de temperatura
- **Corrosividad** — daño a metales y tejidos
- **Reactividad** — liberación violenta de energía o gases nocivos""",
            ),
            (
                "Clasificación ONU — resumen",
                f"""| Clase | Descripción principal |
|-------|----------------------|
| 1 | Explosivos (divisiones 1.1–1.6) |
| 2 | Gases (2.1 inflamables, 2.2 no tóxicos, 2.3 tóxicos) |
| 3 | Líquidos inflamables |
| 4 | Sólidos inflamables, combustión espontánea, reactivos al agua |
| 5 | Comburentes y peróxidos orgánicos |
| 6 | Tóxicas e infecciosas |
| 7 | Materiales radiactivos |
| 8 | Sustancias corrosivas |
| 9 | Mercancías peligrosas varias |

Cada sustancia tiene un **número ONU** de cuatro dígitos que determina requisitos de embalaje, etiquetado y manipulación.

{img_block(*IMG[2][0])}""",
            ),
            (
                "Grupo de embalaje",
                """Indica el grado de peligro dentro de una clase:
- **GE I** — Gran peligro
- **GE II** — Peligro medio
- **GE III** — Peligro menor

No todas las clases tienen grupos de embalaje. Se determina mediante pruebas o listas oficiales de la ONU.""",
            ),
            (
                "Etiquetas de peligro en bultos",
                """**Forma:** rombo mínimo 100×100 mm (74×74 mm en bultos pequeños).

**Colocación:** al menos en un lado o extremo, sobre fondo contrastante.

**Contenido:** símbolo de clase, número de división (ej. 3, 4.1, 6.1) y palabras como INFLAMABLE, TÓXICO o CORROSIVO.

Si hay **riesgo subsidiario**, se coloca la etiqueta adicional correspondiente.""",
            ),
            (
                "Rótulos y paneles naranja en vehículos",
                """**Rótulos (rombos):** mínimo 250×250 mm en laterales y parte trasera del vehículo o cisterna.

**Panel naranja:** rectángulo mínimo 400×300 mm:
- **Parte superior:** número Kemler (identificación del peligro)
- **Parte inferior:** número ONU de cuatro dígitos

Ejemplo Kemler: **33** = líquido inflamable altamente inflamable; **583** = comburente y corrosivo.""",
            ),
            (
                "Hoja de Datos de Seguridad (HDS)",
                """La HDS contiene 16 secciones. Para transporte, la **Sección 14** indica clase ONU, número ONU, nombre de expedición, grupo de embalaje y requisitos de embalaje/etiquetado.

El conductor y el personal de emergencia deben saber localizar rápidamente:
- Identificación del producto
- Medidas de primeros auxilios
- Medidas de lucha contra incendio
- Medidas ante derrames
- Información de transporte""",
            ),
            (
                "Tarjetas de emergencia (NTC 4532)",
                """Documento **obligatorio a bordo** con información vital: producto, peligros, medidas de contención, EPP, primeros auxilios y contactos de emergencia.

Debe estar accesible al conductor y coincidir con la carga transportada.""",
            ),
            (
                "Compatibilidad y segregación",
                """Sustancias **incompatibles** no deben transportarse juntas. Las tablas de segregación usan códigos:
- **O** — Sin restricción
- **X** — Prohibido transportar juntas
- **A** — Separación específica requerida

Ejemplos críticos: explosivos con inflamables; comburentes con inflamables; ácidos con cianuros; corrosivos acuosos con reactivos al agua (Clase 4.3).""",
            ),
        ],
    ),
    3: (
        "MÓDULO 3. CLASE 1 — EXPLOSIVOS",
        "2 Horas",
        [
            (
                "Definición y peligro principal",
                f"""**Clase 1:** sustancias o artículos que pueden producir gases, presión y velocidad capaces de causar daños graves en los alrededores por efecto de una explosión.

Incluye objetos que contienen sustancias explosivas.

Ejemplos: dinamita, TNT, pólvora negra, nitroglicerina, fuegos artificiales, detonadores.

{img_block(*IMG[3][0])}""",
            ),
            (
                "Divisiones de la Clase 1",
                """| División | Riesgo principal |
|----------|-----------------|
| 1.1 | Explosión de toda la masa (dinamita, TNT — UN 0082) |
| 1.2 | Proyección (granadas — UN 0283) |
| 1.3 | Incendio con bajo riesgo de explosión (pólvora — UN 0027) |
| 1.4 | Bajo riesgo en ignición (pirotecnia — UN 0336) |
| 1.5 | Sustancias muy insensibles (ANFO — UN 0482) |
| 1.6 | Artículos extremadamente insensibles (detonadores — UN 0486) |""",
            ),
            (
                "Propiedades y riesgos en transporte",
                """Riesgos asociados:
- Sensibilidad al impacto, fricción, calor o descarga estática
- Detonación en cadena si no hay segregación adecuada
- Proyección de fragmentos a larga distancia
- Contaminación por residuos de explosivos

Requieren embalajes homologados UN, prohibición de transporte mixto y rutas controladas.""",
            ),
            (
                "Embalaje y rotulado",
                """Embalajes certificados según NTC 4702-1 con marca de homologación UN.

Etiqueta Clase 1 (explosivo) en rombo naranja con símbolo de explosión.

Marcado: nombre de expedición ONU, número UN, etiquetas de división.""",
            ),
            (
                "Medidas de emergencia — Clase 1",
                """Ante incendio o detonación sospechada:
1. Evacuar a distancia segura (mínimo 500 m según magnitud)
2. No usar agua en algunos explosivos sensibles — consultar tarjeta de emergencia
3. Alertar bomberos y autoridades especializadas
4. No manipular restos sin personal calificado
5. Acordonar y evitar fuentes de ignición o impacto""",
            ),
        ],
    ),
    4: (
        "MÓDULO 4. CLASE 2 — GASES",
        "2 Horas",
        [
            (
                "Definición y estados",
                f"""**Clase 2:** sustancias gaseosas a 20 °C y 101,3 kPa.

Tipos:
- **Comprimidos** — totalmente gaseosos (aire comprimido)
- **Licuados** — parcialmente líquidos (GLP, propano)
- **Criogénicos** — líquidos a muy baja temperatura (nitrógeno)
- **En solución** — disueltos en líquido (acetileno en acetona)

{img_block(*IMG[4][0])}""",
            ),
            (
                "Divisiones",
                """| División | Descripción | Ejemplos |
|----------|-------------|----------|
| 2.1 | Gases inflamables | Propano UN 1075, butano, aerosoles |
| 2.2 | No inflamables, no tóxicos | Nitrógeno, CO₂, aire UN 1006 |
| 2.3 | Gases tóxicos | Cloro UN 1017, amoníaco anhidro |""",
            ),
            (
                "Propiedades críticas",
                """- Alta presión en cilindros — riesgo de BLEVE en incendios
- Gases más densos que el aire se acumulan en zonas bajas
- Gases más ligeros se elevan y dispersan
- Fugas de 2.1 forman atmósferas inflamables
- Fugas de 2.3 requieren EPP respiratorio y evacuación""",
            ),
            (
                "Transporte de GLP",
                """Requisitos especiales:
- Válvulas y conexiones homologadas
- Control de temperatura y ventilación
- Prohibición de calor directo sobre recipientes
- Inspección de mangueras y acoples antes del descargue
- Rotulado específico según NTC 1692""",
            ),
            (
                "Emergencias — gases",
                """1. Detener fuga si es seguro (cerrar válvula)
2. Evacuar zona a favor del viento
3. Eliminar fuentes de ignición (Clase 2.1)
4. No entrar en atmósferas tóxicas sin equipo (Clase 2.3)
5. Consultar tarjeta de emergencia y CISTEMA (Colombia)""",
            ),
        ],
    ),
    5: (
        "MÓDULO 5. CLASE 3 — LÍQUIDOS INFLAMABLES",
        "2 Horas",
        [
            (
                "Definición",
                f"""**Clase 3:** líquidos o mezclas que liberan vapores inflamables a temperatura ≤ 60 °C (punto de inflamación).

Ejemplos: gasolina UN 1203, etanol, benceno, pinturas, disolventes.

El riesgo principal es la formación de atmósferas explosivas y la propagación rápida del incendio.

{img_block(*IMG[5][0])}""",
            ),
            (
                "Punto de inflamación y vapor",
                """**Punto de inflamación:** temperatura mínima donde el líquido emite vapor suficiente para arder.

**Presión de vapor:** alta volatilidad aumenta riesgo de atmósfera inflamable en contenedores cerrados.

**Conductividad eléctrica baja:** riesgo de chispas estáticas — requiere puesta a tierra y conexión equipotencial en trasvase.""",
            ),
            (
                "Transporte en cisternas",
                f"""Requisitos:
- Cisterna homologada para la sustancia
- Válvulas de alivio y rompeolas
- Espacio para dilatación térmica
- Procedimiento seguro de cargue y descargue
- Inspección previa de sellos y mangueras

{img_block(*IMG[5][1])}""",
            ),
            (
                "Rotulado y documentación",
                """Etiqueta Clase 3 (llama) en rombo rojo.

Panel naranja con Kemler y número ONU en vehículo.

HDS y tarjeta de emergencia con datos de inflamabilidad y extinción (espuma, polvo seco — no agua en muchos hidrocarburos).""",
            ),
            (
                "Emergencias — derrames e incendios",
                """**Derrame:** contener con absorbentes, evitar desagües, eliminar ignición, ventilar.

**Incendio:** usar agente extintor adecuado según HDS; enfriar recipientes expuestos; evacuar si hay riesgo de BLEVE en cisternas.""",
            ),
        ],
    ),
    6: (
        "MÓDULO 6. CLASE 4 — SÓLIDOS INFLAMABLES",
        "2 Horas",
        [
            (
                "Definición general",
                f"""**Clase 4:** sólidos o sustancias con inestabilidad térmica o alta reactividad que ofrecen peligro de incendio.

Tres divisiones con pictogramas diferenciados.

{img_block(*IMG[6][0])}""",
            ),
            (
                "División 4.1 — Sólidos inflamables",
                """Sólidos inflamables, autorreactivos o explosivos sólidos insensibilizados.

Pueden encenderse por fricción o contribuir al fuego.

Ejemplos: fósforo rojo UN 1338, azocompuestos, nitroalmidón humidificado.""",
            ),
            (
                "División 4.2 — Combustión espontánea",
                """Sustancias que se calientan espontáneamente al contacto con el aire (pirofóricas).

Ejemplos: carbón activado UN 1362, hidrosulfito de sodio, harina de pescado.""",
            ),
            (
                "División 4.3 — Reactivos al agua",
                """Emiten gases inflamables al contacto con agua, a veces violentamente.

Ejemplos: sodio UN 1428, potasio, carburo de calcio (libera acetileno).

**Crítico:** no usar agua en emergencias sin consultar tarjeta; segregar de corrosivos acuosos.""",
            ),
            (
                "Manipulación y emergencias",
                """- Mantener seco (4.3)
- Evitar calor y fricción (4.1)
- Ventilar y enfriar (4.2)
- En derrames: aislar, usar agentes secos, alertar bomberos especializados""",
            ),
        ],
    ),
    7: (
        "MÓDULO 7. CLASES 5 Y 6 — COMBURENTES, TÓXICOS E INFECCIOSAS",
        "2 Horas",
        [
            (
                "Clase 5 — Comburentes y peróxidos",
                f"""**División 5.1 — Sustancias comburentes:** liberan oxígeno y favorecen la combustión de otros materiales.

Ejemplos: nitrato amónico UN 2067, peróxido de hidrógeno.

**División 5.2 — Peróxidos orgánicos:** estructuras -O-O- inestables, sensibles a impacto/fricción.

Ejemplos: peróxido de benzoílo, MEKP UN 3105.

{img_block(*IMG[7][0])}""",
            ),
            (
                "Riesgos Clase 5",
                """- Reacción violenta con inflamables (Clase 3 y 4)
- Descomposición exotérmica
- Incendios intensos difíciles de extinguir
- Segregación obligatoria de combustibles""",
            ),
            (
                "Clase 6.1 — Sustancias tóxicas",
                f"""Líquidos o sólidos que causan daño grave o muerte por ingestión, inhalación o contacto cutáneo.

Clasificación por DL50 oral/dérmica y CL50 inhalatoria.

Ejemplos: cianuros UN 1588, plaguicidas, sales de metales pesados.

{img_block(*IMG[7][1])}""",
            ),
            (
                "Clase 6.2 — Sustancias infecciosas",
                """Microorganismos patógenos que pueden causar enfermedad en personas o animales.

Ejemplos: muestras diagnósticas UN 3373, ántrax, tuberculosis.

Requieren embalaje triple, bioseguridad y prohibición de mezcla con alimentos.""",
            ),
            (
                "Emergencias Clases 5 y 6",
                """- EPP completo según HDS (guantes, respirador, traje)
- Evacuación y ventilación en fugas tóxicas
- No mezclar derrames con otros productos
- Contactar CISTEMA y servicios de salud en exposiciones""",
            ),
        ],
    ),
    8: (
        "MÓDULO 8. CLASES 7 Y 8 — RADIOACTIVOS Y CORROSIVOS",
        "2 Horas",
        [
            (
                "Clase 7 — Materiales radiactivos",
                f"""Sustancias con radionúclidos cuyo peligro depende de la actividad y tipo de radiación (alfa, beta, gamma).

Contaminación significativa desde 0,4 Bq/cm² (beta/gamma) o 0,04 Bq/cm² (alfa).

Ejemplos: uranio, cesio-137, equipos médicos UN 2915.

{img_block(*IMG[8][0])}""",
            ),
            (
                "Transporte radiactivo",
                """- Categorías I-III según índice de transporte
- Blindaje y distancia de seguridad
- Símbolo trefoil en etiquetas
- Conductor con carné de protección radiológica cuando aplique
- Monitoreo y límites de dosis""",
            ),
            (
                "Clase 8 — Sustancias corrosivas",
                f"""Sustancias que por acción química dañan severamente piel, tejidos, metales o materiales.

Incluye ácidos, bases y gases/vapores corrosivos.

Ejemplos: ácido sulfúrico UN 1830, hidróxido de sodio.

{img_block(*IMG[8][1])}""",
            ),
            (
                "Riesgos y manipulación corrosivos",
                """- Quemaduras químicas graves
- Corrosión de vehículo y embalaje en derrames
- Reacciones violentas ácido-base
- Segregación de metales, cianuros y reactivos al agua""",
            ),
            (
                "Emergencias 7 y 8",
                """**Radiactivo:** acordonar, medir dosis, personal especializado, no manipular sin blindaje.

**Corrosivo:** neutralizar solo si HDS lo indica, lavar exposición cutánea/ocular con agua abundante, EPP químico.""",
            ),
        ],
    ),
    9: (
        "MÓDULO 9. CLASE 9, EMERGENCIAS, PRIMEROS AUXILIOS Y CIERRE",
        "3 Horas",
        [
            (
                "Clase 9 — Mercancías peligrosas varias",
                f"""Sustancias no cubiertas en otras clases pero con riesgo en transporte.

Ejemplos: asbesto, pilas de litio, sustancias a temperatura elevada, materiales peligrosos para el ambiente UN 3077.

Requieren identificación ONU específica y medidas según ficha de emergencia.

{img_block(*IMG[9][0])}""",
            ),
            (
                "Atención inicial de emergencias",
                """Secuencia recomendada:
1. **Identificar** sustancia y evaluar magnitud
2. **Asegurar** personal, acordonar, eliminar ignición
3. **Notificar** líneas de emergencia y CISTEMA
4. **Contener** fuga/derrame con EPP si es seguro
5. **Esperar** apoyo especializado (bomberos, SCI)""",
            ),
            (
                "Coordinación con autoridades",
                """- Comunicación inicial con datos: producto, cantidad, ubicación, víctimas
- **Sistema Comando de Incidentes (SCI)** con roles definidos
- **Puesto de Mando Unificado (PMU)** para información centralizada
- Bomberos, Policía, Cruz Roja, Defensa Civil según el caso""",
            ),
            (
                "Protocolo ante incidentes",
                """**Preparación:** identificar riesgos, plan documentado, equipos, simulacros.

**Respuesta:** EPP, alarma, contención, aislamiento del área, primeros auxilios.

**Recuperación:** limpieza, disposición de residuos, investigación de causa, lecciones aprendidas.""",
            ),
            (
                "Primeros auxilios en incidentes químicos",
                """- Retirar expuesto del área contaminada
- Lavar piel/ojos 15–20 min con agua (salvo excepciones HDS)
- No inducir vómito en ingestiones sin orientación
- Buscar atención médica con datos del producto (tarjeta/HDS)
- RCP solo con protección si hay riesgo de contaminación""",
            ),
            (
                "Seguridad vial y valores del conductor",
                """El conductor de MP debe integrar:
- Respeto a normas de tránsito y velocidades
- Prevención de fatiga y distracciones
- Comunicación clara en emergencias
- Honestidad en la declaración de carga
- Compromiso con la vida propia, la ajena y el medio ambiente""",
            ),
            (
                "Cierre del curso y certificación",
                """Para aprobar el curso básico obligatorio el participante debe:
- Completar los 20 horas de formación (presencial, virtual o mixta)
- Aprobar evaluaciones por módulo (≥ 60 %)
- Aprobar evaluación final integradora
- Obtener certificado de CEA SERVIAL COLOMBIA válido ante autoridad de transporte

La actualización periódica mantiene vigentes competencias y normativa.""",
            ),
        ],
    ),
}


def main():
    lines = [
        "# Transporte de Mercancías Peligrosas",
        "",
        "Capacitación **Transporte de Mercancías Peligrosas** — **CEA SERVIAL COLOMBIA**. Curso básico obligatorio para conductores y personal involucrado en el transporte terrestre de sustancias peligrosas según Decreto 1079 de 2015.",
        "",
        "**Estructura:** Introducción + 9 módulos (general, SGA, clases ONU 1–9, emergencias).",
        "",
        "---",
        "",
        "## INTRODUCCIÓN AL CURSO",
        "",
        cards_to_md(INTRO),
        "",
    ]

    for mod_id in range(1, 10):
        title, duration, cards = MODULES[mod_id]
        lines.append(f"## {title}")
        lines.append("")
        lines.append(f"**Duración sugerida:** {duration}")
        lines.append("")
        lines.append(cards_to_md(cards))
        lines.append("")

    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Generado: {OUT} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
