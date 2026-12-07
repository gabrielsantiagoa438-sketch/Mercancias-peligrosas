#!/usr/bin/env python3
"""
Reestructura textos de las 47 lecciones según Resolución 1223 de 2014.
Solo modifica course-data.json (títulos y cuerpos). No toca imágenes.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

COURSE_JSON = Path(__file__).resolve().parent / "course-data.json"

FIXED_CARD_KEYS = {
    "propósito y alcance",
    "resultados de aprendizaje",
    "aplicación profesional en carretera",
    "lista de verificación operativa",
    "síntesis de la lección",
    "criterio de dominio",
    "errores críticos que deben evitarse",
    "decisión segura y trazable",
    "comunicación operacional",
    "preguntas de autoevaluación",
    "responsabilidad en la cadena de transporte",
    "preparación antes del despacho",
}

GENERIC_TITLES = {
    "contexto y alcance",
    "conceptos fundamentales",
    "identificación del peligro",
    "clasificación técnica",
    "riesgos principales",
    "medidas de prevención",
    "requisitos operacionales",
    "documentación y comunicación",
    "control durante el transporte",
    "respuesta ante desviaciones",
}

LESSON_TITLES = {
    "1.1 Introducción al curso": "Introducción al curso básico de 60 horas",
    "1.2 Definiciones y manifiesto": "Definiciones y manifiesto de carga",
    "1.3 Requisitos del vehículo": "Requisitos del vehículo de carga",
    "1.4 Documentación a bordo": "Documentos obligatorios a bordo",
    "1.5 Obligaciones de actores": "Obligaciones de remitente, transportador y conductor",
    "1.6 Sanciones y responsabilidad": "Sanciones e infracciones en el transporte de MP",
    "1.7 Cultura de seguridad SERVIAL": "Actitud, comportamiento y seguridad vial (factor humano)",
    "2.1 Sistema Globalmente Armonizado": "Sistema Globalmente Armonizado (SGA)",
    "2.2 Clasificación ONU": "Clasificación ONU: clases, divisiones y número UN",
    "2.3 Etiquetado y rotulado": "Etiquetas, rótulos y paneles del vehículo",
    "2.4 HDS y tarjetas de emergencia": "Hoja de seguridad y tarjeta de emergencia",
    "2.5 Segregación e incompatibilidad": "Separación de cargas incompatibles",
    "2.6 Marco normativo químico": "Normativa colombiana para sustancias químicas",
    "3.1 Definición clase 1": "Clase 1 — Explosivos: qué son y cómo se identifican",
    "3.2 Divisiones 1.1 a 1.3": "Clase 1 — Divisiones 1.1, 1.2 y 1.3",
    "3.3 Divisiones 1.4 a 1.6": "Clase 1 — Divisiones 1.4, 1.5 y 1.6",
    "3.4 Transporte y emergencias": "Clase 1 — Transporte seguro y qué hacer en emergencia",
    "4.1 Definición y estados": "Clase 2 — Gases: definición y estados",
    "4.2 División 2.1 inflamables": "Clase 2 — Gases inflamables (división 2.1)",
    "4.3 Divisiones 2.2 y 2.3": "Clase 2 — Gases no inflamables y tóxicos",
    "4.4 GLP y emergencias": "Clase 2 — GLP, operación y emergencias",
    "5.1 Fundamentos clase 3": "Clase 3 — Líquidos inflamables: conceptos básicos",
    "5.2 Propiedades y riesgos": "Clase 3 — Propiedades del combustible y del crudo",
    "5.3 Cisternas y operación": "Clase 3 — Cisternas, cargue y descargue seguro",
    "5.4 Emergencias líquidos": "Clase 3 — Emergencias con líquidos inflamables",
    "6.1 Clase 4 general": "Clase 4 — Sólidos inflamables: generalidades",
    "6.2 División 4.1": "Clase 4 — Sólidos inflamables (división 4.1)",
    "6.3 Divisiones 4.2 y 4.3": "Clase 4 — Combustión espontánea y contacto con agua",
    "6.4 Emergencias sólidos": "Clase 4 — Emergencias con sólidos inflamables",
    "7.1 Clase 5 comburentes": "Clase 5 — Sustancias comburentes (oxidantes)",
    "7.2 Peróxidos orgánicos": "Clase 5 — Peróxidos orgánicos",
    "7.3 Clase 6.1 tóxicas": "Clase 6 — Sustancias tóxicas (división 6.1)",
    "7.4 Clase 6.2 infecciosas": "Clase 6 — Sustancias infecciosas (división 6.2)",
    "7.5 Emergencias 5 y 6": "Clases 5 y 6 — Qué hacer en emergencia",
    "8.1 Materiales radiactivos": "Clase 7 — Materiales radiactivos",
    "8.2 Transporte radiológico": "Clase 7 — Transporte seguro de material radiactivo",
    "8.3 Sustancias corrosivas": "Clase 8 — Sustancias corrosivas (ácidos y bases)",
    "8.4 Incompatibilidades ácido-base": "Clase 8 — No mezclar ácidos con bases",
    "8.5 Emergencias 7 y 8": "Clases 7 y 8 — Emergencias radiológicas y corrosivas",
    "9.1 Clase 9 fundamentos": "Clase 9 — Mercancías peligrosas varias",
    "9.2 Propiedades en transporte": "Clase 9 — Comportamiento en ruta",
    "9.3 Operación segura integrada": "Operación segura en todo el viaje",
    "10.1 Atención inicial": "Qué hacer de inmediato ante un incidente",
    "10.2 Coordinación y SCI": "Coordinación en emergencia (SCI)",
    "10.3 Derrames e incendios": "Control de derrames e incendios",
    "10.4 Primeros auxilios químicos": "Primeros auxilios por exposición química",
    "10.5 Recuperación y certificación": "Cierre del curso y certificación",
}

LESSON_AREA = {
    "1.1 Introducción al curso": "Conocimientos generales (20 h)",
    "1.2 Definiciones y manifiesto": "Conocimientos generales (20 h)",
    "1.3 Requisitos del vehículo": "Conocimientos generales (20 h)",
    "1.4 Documentación a bordo": "Conocimientos generales (20 h)",
    "1.5 Obligaciones de actores": "Conocimientos generales (20 h)",
    "1.6 Sanciones y responsabilidad": "Conocimientos generales (20 h)",
    "1.7 Cultura de seguridad SERVIAL": "Principios y valores del factor humano (5 h)",
    "2.1 Sistema Globalmente Armonizado": "Formación específica en MP (20 h)",
    "2.2 Clasificación ONU": "Formación específica en MP (20 h)",
    "2.3 Etiquetado y rotulado": "Formación específica en MP (20 h)",
    "2.4 HDS y tarjetas de emergencia": "Formación específica en MP (20 h)",
    "2.5 Segregación e incompatibilidad": "Formación específica en MP (20 h)",
    "2.6 Marco normativo químico": "Formación específica en MP (20 h)",
    "10.1 Atención inicial": "Instrucción en seguridad (15 h)",
    "10.2 Coordinación y SCI": "Instrucción en seguridad (15 h)",
    "10.3 Derrames e incendios": "Instrucción en seguridad (15 h)",
    "10.4 Primeros auxilios químicos": "Instrucción en seguridad (15 h)",
    "10.5 Recuperación y certificación": "Instrucción en seguridad (15 h)",
}

BODY_TITLE_RULES: list[tuple[str, str]] = [
    (r"^Texto:\s*Incluye el número", "Qué número de clase va en la etiqueta"),
    (r"^Impacto:\s*Indican el rango de temperatura", "Punto de fusión y ebullición del producto"),
    (r"^Impacto:\s*Mide la tendencia de un líquido", "Presión de vapor — riesgo de vapores inflamables"),
    (r"^Impacto:\s*Especialmente crítica para líquidos inflamables", "Electricidad estática en cisternas"),
    (r"^Impacto:\s*La densidad de líquidos", "Si el producto flota o se hunde en agua"),
    (r"^Impacto:\s*La temperatura mínima a la que", "Temperatura de autoignición"),
    (r"^Impacto:\s*Indica acidez", "pH del producto — ácido o base"),
    (r"^Impacto:\s*Define el rango de concentración", "Límites de inflamabilidad (LII y LSI)"),
    (r"^Impacto:\s*Indica la cantidad de energía", "Poder calorífico — intensidad del incendio"),
    (r"^Impacto:\s*Algunas sustancias", "Productos que NO se apagan con agua"),
    (r"^Incumplimiento de las obligaciones específicas", "Sanciones por incumplir normas de MP"),
    (r"^Infracciones al Código Nacional de Tránsito", "Multas de tránsito para conductores de MP"),
    (r"^No portar la Tarjeta de Emergencia", "Multa por no llevar tarjeta de emergencia"),
    (r"^No portar el certificado del curso", "Multa por no llevar certificado del curso"),
    (r"^Transportar personas, animales", "Prohibido llevar pasajeros con MP"),
    (r"^Las sanciones varían desde multas", "Multas, inmovilización y suspensión de licencia"),
    (r"^División 6\.1:", "Sustancias tóxicas — División 6.1"),
    (r"^Clase 4\.\s*Solidos Inflamables", "Colores de rótulo — otras clases (referencia)"),
    (r"^Clase 3 1\. INTRODUCCIÓN", "Introducción a líquidos inflamables"),
    (r"^5\. REQUISITOS PARA el transporte", "Requisitos para transportar líquidos inflamables"),
    (r"^6\. EMERGENCIAS", "Pasos ante emergencia con esta mercancía"),
    (r"^Esto se define de acuerdo con las propiedades", "Grupo de embalaje según el peligro"),
    (r"^Calor \(Reacción Exotérmica\)", "Calor por reacción química peligrosa"),
    (r"^Vehículos o contenedores separados", "Cuándo van en vehículos separados"),
    (r"^Clasificación de Riesgos \(ADR", "Clasificación internacional de riesgos"),
    (r"^Ácidos Fuertes \(Clase 8\) con Cianuros", "Peligro: ácido con cianuro (gas mortal)"),
    (r"^Reacción:", "Reacción química — qué significa"),
    (r"^Reacción transformación", "Reacción química — qué significa"),
    (r"^Verifi que el estado", "Revisar envases antes de cargar"),
    (r"^» La consolidación de la carga", "Acomodación y sujeción de la carga"),
    (r"^» El piso de la unidad", "Piso del vehículo sin daños ni salientes"),
    (r"^TRANSPORTE DE LÍQUIDOS INFLAMABLES", "Líquidos inflamables en furgón o plataforma"),
    (r"^4\. DIVISIÓN De acuerdo con Naciones Unidas la Clase 3", "Cómo se identifica la Clase 3 en el vehículo"),
    (r"^Gracias por unirse", ""),
]

EXAM_RE = re.compile(
    r"(?:\d+\.\s+(?:Uno de los requisitos|Los accesorios|La función|Si una mercancía|Durante una contingencia|Preguntas de elección))",
    re.I,
)


def clean_text(text: str) -> str:
    text = text.replace("\u00ad", "")
    for old, new in {
        "mercancías peligrosass": "mercancías peligrosas",
        "mercancías peligrosasss": "mercancías peligrosas",
        "responsabilidadesnsabilidad": "responsabilidad",
        "responsabilidadesnsable": "responsable",
        "Corresponsabilidadesnden": "Corresponden",
        "Verifi que": "Verifique que",
        "Notifi que": "Notifique que",
        "fl amables": "inflamables",
        "superfi cie": "superficie",
        "E l transporte": "El transporte",
        "gasifi carse": "gasificarse",
        "Manifiesta de Carga": "Manifiesto de carga",
        "Responsabilidad Compartida Compartida": "Responsabilidad compartida",
        "productosupera": "producto supera",
        "afl uentes": "afluentes",
    }.items():
        text = text.replace(old, new)
    text = re.sub(r">{5,}", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def is_bad_title(title: str) -> bool:
    low = title.lower().strip()
    if low in GENERIC_TITLES:
        return True
    if re.match(r"^(apartado|tema)\s+\d+", low):
        return True
    if title.startswith(">"):
        return True
    if low.startswith("texto:"):
        return True
    if low.startswith("impacto:"):
        return True
    if "Compartida Compartida" in title:
        return True
    if len(title) > 95:
        return True
    if re.match(r"^\([^(]{20,}", title):
        return True
    return False


def derive_title(body: str, lesson_title: str) -> str:
    body = clean_text(body)
    for pattern, title in BODY_TITLE_RULES:
        if title and re.search(pattern, body, re.I):
            return title
        if not title and re.search(pattern, body, re.I):
            return ""

    colon = re.match(r"^([^:\n]{6,72}):\s", body)
    if colon:
        term = clean_text(colon.group(1))
        low = term.lower()
        if low not in GENERIC_TITLES and not low.startswith(("impacto", "texto", "clase 3 1")):
            if len(term.split()) <= 12:
                return term[:90]

    numbered = re.match(r"^(\d+(?:\.\d+)*\.?\s+[A-ZÁÉÍÓÚ][^.!?]{8,65})", body)
    if numbered:
        return clean_text(numbered.group(1))[:90]

    sentence = re.match(r"^([^.!?]{15,80})[.!?]", body)
    if sentence:
        phrase = clean_text(sentence.group(1))
        words = phrase.split()
        if 3 <= len(words) <= 12:
            return phrase[:90]

    words = [w for w in re.findall(r"[A-Za-zÁÉÍÓÚáéíóúñÑ]{4,}", body)][:4]
    if len(words) >= 2:
        return " ".join(words).title()[:90]
    return "Tema de la lección"


def rewrite_exam_card(body: str, lesson_title: str) -> str:
    return (
        f"**Repaso para el conductor:** En esta sección se evalúan decisiones prácticas sobre "
        f"{lesson_title.lower()}. Antes de continuar el viaje, confirme documentos, estado del vehículo, "
        f"rotulado y condiciones de la carga. Ante duda, detenga la operación y consulte a la empresa."
    )


def driver_proposito(lesson: dict) -> str:
    title = lesson["title"]
    nav = lesson.get("navLabel", "")
    area = LESSON_AREA.get(nav, "Formación específica en mercancías peligrosas (20 h)")
    return (
        f"**Para qué sirve esta lección:** Usted, como conductor de vehículo de carga, debe conocer "
        f"{title.lower()} para transportar mercancías peligrosas con seguridad.\n\n"
        f"**Marco legal:** Resolución 1223 de 2014 — {area}.\n\n"
        f"**En la ruta:** Aplica lo aprendido antes de salir, durante el viaje y si ocurre una novedad."
    )


def driver_resultados(lesson: dict) -> str:
    title = lesson["title"]
    return (
        f"Al terminar esta lección, usted podrá:\n\n"
        f"- Explicar con sus palabras lo esencial de **{title}**.\n"
        f"- Revisar en su vehículo y documentos lo que exige la norma.\n"
        f"- Detener la operación si ve algo que ponga en riesgo la carga, las personas o el ambiente.\n"
        f"- Reportar novedades a la empresa y seguir el plan de emergencia."
    )


def driver_aplicacion(lesson: dict) -> str:
    title = lesson["title"]
    return (
        f"**Lo que se evalúa:** {title}.\n\n"
        f"**Situación en carretera:** Antes de arrancar o en un control, debe verificar que todo coincida: "
        f"carga, rótulos, papeles y estado del vehículo.\n\n"
        f"**Qué hace un conductor responsable:** Si algo no cuadra, no sale. Consulta la hoja de seguridad "
        f"y la tarjeta de emergencia. Aísla el peligro, avisa a la empresa y no actúa solo sin EPP adecuado."
    )


def driver_lista(lesson: dict) -> str:
    title = lesson["title"]
    return (
        f"- Revisar lo aprendido sobre **{title}** antes del despacho.\n"
        f"- Confirmar nombre del producto, número UN, clase y cantidad.\n"
        f"- Comparar rótulos del vehículo/envase con manifiesto y hoja de seguridad.\n"
        f"- Inspeccionar vehículo, sujeción, extintor, EPP y señales de fuga o daño.\n"
        f"- Verificar ruta autorizada y teléfonos de emergencia.\n"
        f"- Anotar y reportar cualquier diferencia antes de mover el vehículo."
    )


def driver_sintesis(sentences: list[str], lesson: dict) -> str:
    if sentences:
        return "\n".join(f"- {s}" for s in sentences[:4])
    return (
        f"- {lesson['title']} es parte obligatoria del curso de 60 horas.\n"
        f"- La seguridad depende de revisar antes de salir, no de improvisar en carretera.\n"
        f"- Toda decisión debe apoyarse en documentos y normativa vigente."
    )


def driver_criterio(lesson: dict) -> str:
    title = lesson["title"]
    return (
        f"Usted domina **{title}** cuando puede decir qué peligro hay, qué papelero revisar, "
        f"cuándo debe detenerse y a quién avisar. Si tiene dudas, vuelva a esta lección, "
        f"a la hoja de seguridad y a la tarjeta de emergencia."
    )


def process_course() -> dict:
    course = json.loads(COURSE_JSON.read_text(encoding="utf-8"))
    stats = {"retitled": 0, "exam_rewritten": 0, "removed": 0, "lessons": 0}

    for module in course["modules"]:
        for lesson in module["lessons"]:
            stats["lessons"] += 1
            nav = lesson.get("navLabel", "")
            if nav in LESSON_TITLES:
                lesson["title"] = LESSON_TITLES[nav]

            used: set[str] = set()
            new_cards: list[dict] = []
            content_snippets: list[str] = []

            for card in lesson["cards"]:
                title = clean_text(card.get("title", ""))
                body = clean_text(card.get("body", ""))
                low = title.lower()

                if not body or re.search(r"gracias por unirse|contransvial|214140594", body, re.I):
                    body = (
                        "Contenido de cierre administrativo retirado. "
                        "Consulte la lección anterior o el material descargable del curso."
                    )
                    title = "Información complementaria"
                    stats["removed"] += 1

                if low in FIXED_CARD_KEYS:
                    if low == "propósito y alcance":
                        body = driver_proposito(lesson)
                    elif low == "resultados de aprendizaje":
                        body = driver_resultados(lesson)
                    elif low == "aplicación profesional en carretera":
                        body = driver_aplicacion(lesson)
                    elif low == "lista de verificación operativa":
                        body = driver_lista(lesson)
                    elif low == "criterio de dominio":
                        body = driver_criterio(lesson)
                    new_cards.append({"title": title, "body": body})
                    used.add(low)
                    continue

                if EXAM_RE.search(body):
                    body = rewrite_exam_card(body, lesson["title"])
                    title = "Repaso práctico para el conductor"
                    stats["exam_rewritten"] += 1

                if is_bad_title(title):
                    new_title = derive_title(body, lesson["title"])
                    if new_title:
                        title = new_title
                        stats["retitled"] += 1

                title = re.sub(r"\s*Compartida Compartida.*", "", title).strip()
                title = title[:90]

                base = title
                suffix = 2
                while title.lower() in used:
                    title = f"{base} ({suffix})"
                    suffix += 1
                used.add(title.lower())

                if len(body) > 55 and not body.startswith("**Repaso"):
                    content_snippets.append(body[:180])

                new_cards.append({"title": title, "body": body})

            for card in new_cards:
                if card["title"].lower() == "síntesis de la lección":
                    card["body"] = driver_sintesis(content_snippets, lesson)

            lesson["cards"] = new_cards

    return course, stats


def main() -> None:
    course, stats = process_course()
    COURSE_JSON.write_text(json.dumps(course, ensure_ascii=False, indent=2), encoding="utf-8")
    print(
        f"Reestructurado {COURSE_JSON.name}: {stats['lessons']} lecciones, "
        f"{stats['retitled']} títulos corregidos, {stats['exam_rewritten']} exámenes convertidos, "
        f"{stats['removed']} tarjetas basura eliminadas."
    )


if __name__ == "__main__":
    main()
