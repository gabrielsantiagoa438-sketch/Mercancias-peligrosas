#!/usr/bin/env python3
"""Segunda pasada: títulos coherentes, limpieza HSE y corrección de textos en course-data.json."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COURSE_JSON = Path(__file__).resolve().parent / "course-data.json"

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

FIXED_CARDS = {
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

LESSON_TITLES = {
    "1.1 Introducción al curso": "Introducción al curso y plan de formación (60 h)",
    "1.2 Definiciones y manifiesto": "Definiciones operativas y manifiesto de carga",
    "1.3 Requisitos del vehículo": "Requisitos técnicos del vehículo de carga",
    "1.4 Documentación a bordo": "Documentación obligatoria a bordo",
    "1.5 Obligaciones de actores": "Obligaciones de remitente, transportador y destinatario",
    "1.6 Sanciones y responsabilidad": "Sanciones, responsabilidad y trazabilidad",
    "1.7 Cultura de seguridad SERVIAL": "Cultura de seguridad, SST y SGSV",
    "2.1 Sistema Globalmente Armonizado": "Sistema Globalmente Armonizado (SGA)",
    "2.2 Clasificación ONU": "Clasificación ONU: clases, divisiones y número UN",
    "2.3 Etiquetado y rotulado": "Etiquetado, rotulado y paneles de identificación",
    "2.4 HDS y tarjetas de emergencia": "HDS/SDS y tarjetas de emergencia (NTC 4532)",
    "2.5 Segregación e incompatibilidad": "Segregación e incompatibilidad de cargas",
    "2.6 Marco normativo químico": "Marco normativo para sustancias químicas peligrosas",
    "3.1 Definición clase 1": "Clase 1: definición, glosario y marco normativo",
    "3.2 Divisiones 1.1 a 1.3": "Clase 1: divisiones 1.1, 1.2 y 1.3",
    "3.3 Divisiones 1.4 a 1.6": "Clase 1: divisiones 1.4, 1.5 y 1.6",
    "3.4 Transporte y emergencias": "Clase 1: transporte seguro y respuesta a emergencias",
    "4.1 Definición y estados": "Clase 2: definición y estados del gas",
    "4.2 División 2.1 inflamables": "Clase 2: división 2.1 — gases inflamables",
    "4.3 Divisiones 2.2 y 2.3": "Clase 2: divisiones 2.2 y 2.3 — no inflamables y tóxicos",
    "4.4 GLP y emergencias": "Clase 2: GLP, operación y emergencias",
    "5.1 Fundamentos clase 3": "Clase 3: líquidos inflamables — fundamentos",
    "5.2 Propiedades y riesgos": "Clase 3: propiedades fisicoquímicas y riesgos",
    "5.3 Cisternas y operación": "Clase 3: cisternas, cargue y operación segura",
    "5.4 Emergencias líquidos": "Clase 3: emergencias con líquidos inflamables",
    "6.1 Clase 4 general": "Clase 4: sólidos inflamables — marco general",
    "6.2 División 4.1": "Clase 4: división 4.1 — sólidos inflamables",
    "6.3 Divisiones 4.2 y 4.3": "Clase 4: divisiones 4.2 y 4.3",
    "6.4 Emergencias sólidos": "Clase 4: emergencias con sólidos inflamables",
    "7.1 Clase 5 comburentes": "Clase 5: sustancias comburentes (oxidantes)",
    "7.2 Peróxidos orgánicos": "Clase 5: peróxidos orgánicos (división 5.2)",
    "7.3 Clase 6.1 tóxicas": "Clase 6: sustancias tóxicas (división 6.1)",
    "7.4 Clase 6.2 infecciosas": "Clase 6: sustancias infecciosas (división 6.2)",
    "7.5 Emergencias 5 y 6": "Clases 5 y 6: respuesta a emergencias químicas",
    "8.1 Materiales radiactivos": "Clase 7: materiales radiactivos — fundamentos",
    "8.2 Transporte radiológico": "Clase 7: transporte radiológico y controles",
    "8.3 Sustancias corrosivas": "Clase 8: sustancias corrosivas — identificación y riesgos",
    "8.4 Incompatibilidades ácido-base": "Clase 8: incompatibilidades ácido-base y segregación",
    "8.5 Emergencias 7 y 8": "Clases 7 y 8: emergencias radiológicas y corrosivas",
    "9.1 Clase 9 fundamentos": "Clase 9: mercancías peligrosas varias",
    "9.2 Propiedades en transporte": "Clase 9: propiedades fisicoquímicas en transporte",
    "9.3 Operación segura integrada": "Operación segura integrada en rutas de crudo y MP",
    "10.1 Atención inicial": "Atención inicial ante incidentes con MP",
    "10.2 Coordinación y SCI": "Coordinación operativa y Sistema de Comando de Incidentes (SCI)",
    "10.3 Derrames e incendios": "Control de derrames e incendios con mercancías peligrosas",
    "10.4 Primeros auxilios químicos": "Primeros auxilios en exposición química",
    "10.5 Recuperación y certificación": "Recuperación operativa, cierre y certificación del curso",
}


def clean_body(text: str) -> str:
    text = text.replace("\u00ad", "")
    replacements = {
        "Monogafa química": "Traje de protección química (monogafa)",
        "gasifi carse": "gasificarse",
        "Damente frío": "Extremadamente frío",
        "Manifiesta de Carga": "Manifiesto de carga",
        "ELTRANSPORTE": "el transporte",
        "Principalm ente": "Principalmente",
        "alm acenam iento": "almacenamiento",
        "mercancías peligrosass": "mercancías peligrosas",
        "mercancías peligrosasss": "mercancías peligrosas",
        "responsabilidadesnsabilidad": "responsabilidad",
        "responsabilidadesnsable": "responsable",
        "Corresponsabilidadesnden": "Corresponden",
        "Notifi que": "Notifique",
        "afl uentes": "afluentes",
        "Responsabilidad Compartida Compartida": "Responsabilidad compartida",
        "productosupera": "producto supera",
    }
    for old, new in replacements.items():
        text = text.replace(old, new)
    text = re.sub(r">{5,}", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def derive_title(body: str) -> str:
    body = clean_body(body)
    patterns = [
        r"^([A-ZÁÉÍÓÚ][^:\n]{5,68}):\s",
        r"^(\d+(?:\.\d+)*\s+[A-ZÁÉÍÓÚ][^.!?]{8,70})",
        r"^(?:La|El|Los|Las|Un|Una)\s+[^.!?]{12,78}[.!?]",
        r"^([^.!?]{18,78})[.!?]",
    ]
    for pattern in patterns:
        match = re.match(pattern, body)
        if not match:
            continue
        title = match.group(1) if match.lastindex else match.group(0)
        title = re.sub(r"^\d+(?:\.\d+)*[.)]?\s*", "", title.strip(" .:-–—*#»«"))
        title = re.sub(
            r"(?i)^(?:transporte de mercanc[ií]as peligrosas en veh[ií]culos automotores de carga\s*)+",
            "",
            title,
        )
        title = re.sub(r"\s+\d{1,3}\s*$", "", title).strip()
        if title.isupper():
            title = title.capitalize()
        elif title:
            title = title[0].upper() + title[1:]
        if 2 <= len(title.split()) <= 14 and title.lower() not in GENERIC_TITLES:
            return title[:105]
    return ""


def is_garbage(title: str, body: str) -> bool:
    combined = f"{title} {body}".lower()
    if re.search(r">{5,}", combined):
        return True
    if "gracias por unirse" in combined:
        return True
    if re.search(r"\b(cel:|www\.|página web:|contransvial)\b", combined):
        return True
    if re.search(r"preguntas de elección múltiple|preguntas de eleccion multiple", combined):
        return True
    if re.search(r"\d+\.\s+Si una mercancía peligrosa.*\n\s*[a-z]\.\s", body, re.I):
        return True
    if re.search(r"\d+\.\s+Durante una contingencia se liberó", body, re.I):
        return True
    return False


def refine_card(card: dict, used: set[str]) -> dict | None:
    body = clean_body(card.get("body", ""))
    title = clean_body(card.get("title", ""))
    low_title = title.lower()

    if is_garbage(title, body):
        return None
    if low_title in FIXED_CARDS:
        card["body"] = body
        return card

    if (
        low_title in GENERIC_TITLES
        or title.startswith(">")
        or "Compartida Compartida" in title
        or re.match(r"^(Tema|Apartado)\s+\d+", title, re.I)
    ):
        new_title = derive_title(body)
        if new_title:
            title = new_title

    title = re.sub(r"\s*Compartida Compartida.*", "", title).strip()
    title = re.sub(r"^>+\s*", "", title).strip()
    if not title:
        title = derive_title(body) or "Contenido técnico"

    base = title
    suffix = 2
    while title.lower() in used:
        title = f"{base} ({suffix})"
        suffix += 1
    used.add(title.lower())

    card["title"] = title[:105]
    card["body"] = body
    return card


def main() -> None:
    course = json.loads(COURSE_JSON.read_text(encoding="utf-8"))
    removed = 0
    retitled = 0

    for module in course["modules"]:
        for lesson in module["lessons"]:
            nav = lesson.get("navLabel", "")
            if nav in LESSON_TITLES:
                lesson["title"] = LESSON_TITLES[nav]

            used: set[str] = {c["title"].lower() for c in lesson["cards"] if c["title"].lower() in FIXED_CARDS}
            refined: list[dict] = []
            for card in lesson["cards"]:
                old_title = card.get("title", "")
                updated = refine_card(dict(card), used)
                if updated is None:
                    removed += 1
                    continue
                if updated["title"] != old_title:
                    retitled += 1
                refined.append(updated)

            min_cards = 8
            if len(refined) < min_cards:
                # Mantener tarjetas pedagógicas aunque falte contenido fuente
                refined = [c for c in lesson["cards"] if c["title"].lower() in FIXED_CARDS] or refined
            lesson["cards"] = refined

    COURSE_JSON.write_text(json.dumps(course, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Refinado {COURSE_JSON.name}: {retitled} títulos corregidos, {removed} tarjetas basura eliminadas")


if __name__ == "__main__":
    main()
