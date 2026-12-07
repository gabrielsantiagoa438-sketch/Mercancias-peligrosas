#!/usr/bin/env python3
"""Genera course-data.json con ~45 lecciones y cientos de tarjetas desde extracts."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EX = Path(__file__).resolve().parent / "source-extracts"
OUT = Path(__file__).resolve().parent / "course-data.json"

SKIP_IF_LARGER = 2_000_000


def load(name: str) -> str:
    p = EX / name
    if not p.exists():
        for f in EX.iterdir():
            if f.name.lower().startswith(name.lower()[:20]) or name.lower() in f.name.lower():
                p = f
                break
    if not p.exists():
        return ""
    if p.stat().st_size > SKIP_IF_LARGER:
        return p.read_text(encoding="utf-8", errors="replace")[:80000]
    return p.read_text(encoding="utf-8", errors="replace")


def strip_header(text: str) -> str:
    """Elimina metadatos de extracción sin borrar encabezados pedagógicos."""
    text = re.sub(r"(?im)^SOURCE:.*$", "", text)
    text = re.sub(r"(?m)^={5,}\s*$", "", text)
    return text.strip()


def normalize_text(text: str) -> str:
    text = text.replace("\u00ad", "")
    text = re.sub(r"(\w)\s*-\s*\n\s*(\w)", r"\1\2", text)
    replacements = {
        "\u00a0": " ",
        "ﬁ": "fi",
        "ﬂ": "fl",
        "CONTENIDO E INTENSIDAD HORARIA DEL CURSO ACTUALIZACIÓN DE TRANSPORTAN MERCANCÍAS PELIGROSAS": "Curso básico obligatorio de transporte de mercancías peligrosas",
        "Mercancía Peligrosas": "Mercancías peligrosas",
        "mercancías peligrosass": "mercancías peligrosas",
        "mercancías peligrosasss": "mercancías peligrosas",
        "responsabilidadesnsabilidad": "responsabilidad",
        "responsabilidadesnsable": "responsable",
        "Corresponsabilidadesnden": "Corresponden",
        "Notifi que": "Notifique",
        "afl uentes": "afluentes",
        "Manifiesta de Carga": "Manifiesto de carga",
        "Tarjeta de Emergencia para e Transporte": "Tarjeta de emergencia para el transporte",
        "mercancía peligrosa acorde": "mercancía peligrosa, de acuerdo",
        "Monogafa química": "Traje de protección química (monogafa)",
        "gasifi carse": "gasificarse",
        "Damente frío": "Extremadamente frío",
        "Principalm ente": "Principalmente",
        "alm acenam iento": "almacenamiento",
        "Su stancias": "Sustancias",
        "com bu stión": "combustión",
        "oxíg eno": "oxígeno",
        "recom endaciones": "recomendaciones",
        "ELTRANSPORTE": "el transporte",
        "producto s": "productos",
        "descarta": "descarga",
        "Transito": "Tránsito",
        "fisicoquímicas": "fisicoquímicas",
        "FísicoQuímicas": "fisicoquímicas",
        "pre -viaje": "previaje",
        "A Continuación": "A continuación",
        "Normatividad Aplicables": "Normativa aplicable",
        "mejores practicas": "mejores prácticas",
        "E l transporte": "El transporte",
        "S egún": "Según",
        "D e acuerdo": "De acuerdo",
        "L as mercancías": "Las mercancías",
        "notifi cación": "notificación",
        "tráfi co": "tráfico",
        "herra mientas": "herramientas",
        "importanción": "importación",
        "tunel": "túnel",
        "CO 2": "CO₂",
        "exhosto": "tubo de escape",
        "CISTEMA": "centro autorizado de información para emergencias químicas",
        "CISPROQUIM": "centro autorizado de información toxicológica",
        "INDUMIL": "autoridad competente",
        "SENA": "entidad de formación autorizada",
        "SURATEP": "organización especializada",
        "COPETRAN": "empresa transportadora",
        "CRYOGAS": "organización especializada",
        "ECOCAPITAL": "organización especializada",
        "LINDE GAS": "organización especializada",
        "PRODESAL": "organización especializada",
        "TRANSPORTES MULTIGRANEL": "empresa transportadora",
        "SOCIEDAD PORTUARIA REGIONAL DE CARTAGENA": "terminal portuaria",
    }
    for old, new in replacements.items():
        text = text.replace(old, new)
    text = re.sub(
        r"(?i)\b(?:[a-záéíóúñ_-]+|CLASE\s*\d+)\.indd\s+\d+\s+\d{2}/\d{2}/\d{4}\s+\d{1,2}:\d{2}:\d{2}\s*[ap]\.m\.?",
        "",
        text,
    )
    text = re.sub(r"(?i)\bGENERAL\s+\d+\b", "", text)
    text = re.sub(r"(?i)\bCLASE\s+([1-9])\s+\d{1,2}\b", r"Clase \1", text)
    text = re.sub(r"(?i)\bCLASE\s+[1-9]\d{1,2}\b", "", text)
    text = re.sub(r"\b(\w{3,})\s+-\s+(\w{2,})\b", r"\1\2", text)
    text = re.sub(r"\s+", " ", text)
    text = re.sub(r"\s+([,.;:])", r"\1", text)
    return text.strip()


def is_heading(block: str) -> bool:
    block = normalize_text(block)
    if not 5 <= len(block) <= 130:
        return False
    words = block.split()
    if len(words) < 2:
        return False
    return bool(
        block.isupper()
        or re.match(r"^\d+(?:\.\d+)*[.)]?\s+[A-ZÁÉÍÓÚ]", block)
        or re.match(r"^(Clase|División|Sección|Unidad|Artículo|Paso|Etapa)\b", block, re.I)
    )


def clean_heading(text: str) -> str:
    text = normalize_text(text)
    text = re.sub(r"^>+\s*", "", text)
    text = re.sub(r"^\d+(?:\.\d+)*[.)]?\s*", "", text)
    text = re.sub(
        r"(?i)^(?:transporte de mercanc[ií]as peligrosas en veh[ií]culos automotores de carga\s*)+",
        "",
        text,
    )
    text = re.sub(r"\s+\d{1,3}\s*$", "", text)
    text = text.strip(" .:-–—*#»«")
    text = re.sub(r"(?i)^Clase\s+[1-9](?:\.\d+)?\s+", "", text)
    text = re.sub(r"\s{2,}", " ", text)
    if text.isupper():
        text = text.capitalize()
    elif text:
        text = text[0].upper() + text[1:]
    for acronym in ["ONU", "SGA", "HDS", "NTC", "EPP", "SDS", "GLP", "SCI", "PESV", "SGSV", "CANUTEC"]:
        text = re.sub(rf"\b{acronym.lower()}\b", acronym, text, flags=re.I)
    return text[:105]


def is_garbage_block(block: str) -> bool:
    low = block.lower()
    if re.search(r">{5,}", block):
        return True
    if re.search(r"gracias por unirse", low):
        return True
    if re.search(r"\b(cel:|www\.|página web:|contransvial|214140594)\b", low):
        return True
    if re.fullmatch(r"[\d.\-–—\s>]+", block):
        return True
    if len(block) < 90:
        return True
    return False


GENERIC_SECTION_TITLES = {
    title.lower()
    for title in [
        "Contexto y alcance",
        "Conceptos fundamentales",
        "Identificación del peligro",
        "Clasificación técnica",
        "Riesgos principales",
        "Medidas de prevención",
        "Requisitos operacionales",
        "Documentación y comunicación",
        "Control durante el transporte",
        "Respuesta ante desviaciones",
        "Aplicación de la normativa",
        "Criterio profesional del conductor",
    ]
}


def derive_title_from_body(body: str) -> str:
    body = normalize_text(body)
    patterns = [
        r"^([A-ZÁÉÍÓÚ][^:\n]{5,68}):\s",
        r"^(?:La|El|Los|Las|Un|Una)\s+[^.!?]{12,78}[.!?]",
        r"^(\d+(?:\.\d+)*\s+[A-ZÁÉÍÓÚ][^.!?]{8,70})",
        r"^([^.!?]{18,78})[.!?]",
    ]
    for pattern in patterns:
        match = re.match(pattern, body)
        if not match:
            continue
        candidate = clean_heading(match.group(1) if match.lastindex else match.group(0))
        words = candidate.split()
        if 2 <= len(words) <= 14 and candidate.lower() not in GENERIC_SECTION_TITLES:
            return candidate
    return ""


def split_long_block(block: str, max_chars: int = 1150) -> list[str]:
    if len(block) <= max_chars:
        return [block]
    sentences = re.split(r"(?<=[.!?;])\s+", block)
    pieces: list[str] = []
    current = ""
    for sentence in sentences:
        if current and len(current) + len(sentence) + 1 > max_chars:
            pieces.append(current.strip())
            current = sentence
        else:
            current = f"{current} {sentence}".strip()
    if current:
        pieces.append(current.strip())
    return pieces


def content_units(text: str) -> list[dict]:
    """Convierte texto extraído en unidades temáticas coherentes y no fragmentos."""
    text = strip_header(text)
    text = re.sub(r">+\.<+", "\n", text)
    raw_blocks = []
    for raw in re.split(r"\n\s*\n", text):
        block = normalize_text(raw)
        if not block:
            continue
        low = block.lower()
        if is_garbage_block(block):
            continue
        if any(
            marker in low
            for marker in [
                "equipo técnico para la elaboración",
                "equipo tecnico para la elaboracion",
                "(f) (v)",
                ".indd",
                "contenido 1. introducción 2. glosario",
                "contenido 1. introduccion 2. glosario",
                "hoja de respuestas",
                "autoevaluación",
                "autoevaluacion",
                "7. referencias",
                "factura de pago suministrada",
                "las mechas de seguridad son",
                "fuente: manual de seguridad",
                "derechos reservados",
                "isbn",
                "preguntas de elección múltiple",
                "preguntas de eleccion multiple",
            ]
        ):
            continue
        raw_blocks.append(block)
    units: list[dict] = []
    pending_heading = ""
    buffer: list[str] = []
    seen: set[str] = set()

    def flush() -> None:
        nonlocal buffer, pending_heading
        if not buffer:
            return
        body = normalize_text(" ".join(buffer))
        buffer = []
        if len(body) < 90 or re.fullmatch(r"[\d.\-–—\s]+", body):
            return
        for piece in split_long_block(body):
            key = re.sub(r"\W+", "", piece.lower())
            if len(piece) < 90 or key in seen:
                continue
            seen.add(key)
            units.append({"heading": pending_heading, "body": piece})
            pending_heading = ""

    for block in raw_blocks:
        if is_heading(block):
            flush()
            pending_heading = clean_heading(block)
            continue
        if len(block) < 90:
            buffer.append(block)
            if len(" ".join(buffer)) >= 360:
                flush()
            continue
        if buffer:
            buffer.append(block)
            flush()
        else:
            for piece in split_long_block(block):
                key = re.sub(r"\W+", "", piece.lower())
                if key in seen:
                    continue
                seen.add(key)
                units.append({"heading": pending_heading, "body": piece})
                pending_heading = ""
    flush()
    return units


SECTION_TITLES = [
    "Contexto y alcance",
    "Conceptos fundamentales",
    "Identificación del peligro",
    "Clasificación técnica",
    "Riesgos principales",
    "Medidas de prevención",
    "Requisitos operacionales",
    "Documentación y comunicación",
    "Control durante el transporte",
    "Respuesta ante desviaciones",
    "Aplicación de la normativa",
    "Criterio profesional del conductor",
]


def lesson_profile(label: str) -> dict:
    topic = re.sub(r"^\d+(?:\.\d+)?\s*", "", label).strip()
    low = topic.lower()
    if "emergenc" in low or "primeros auxilios" in low or "sci" in low:
        focus = "reconocer el peligro, proteger la escena y activar una respuesta coordinada"
        evidence = "aplicar la secuencia identificar–aislar–notificar sin exponerse"
        situation = "Durante el recorrido ocurre una liberación accidental y todavía no se conoce el comportamiento del producto."
    elif "document" in low or "hds" in low or "tarjeta" in low:
        focus = "verificar, interpretar y mantener disponible la documentación obligatoria"
        evidence = "localizar rápidamente la información crítica para operación y emergencia"
        situation = "En el control previo al despacho se detecta información incompleta o inconsistente entre la carga y sus documentos."
    elif "etiquet" in low or "clasificación" in low or "sga" in low:
        focus = "clasificar e identificar correctamente la mercancía mediante el sistema ONU y el SGA"
        evidence = "relacionar clase, división, número ONU, rótulo y peligro principal"
        situation = "El rótulo del vehículo no coincide con la información declarada en la hoja de datos de seguridad."
    elif "segregación" in low or "incompatib" in low:
        focus = "evaluar compatibilidades y establecer una segregación segura"
        evidence = "detectar combinaciones capaces de producir incendio, explosión o sustancias tóxicas"
        situation = "Dos productos destinados al mismo viaje presentan peligros diferentes y el expedidor solicita cargarlos juntos."
    elif "vehículo" in low or "cisterna" in low or "operación" in low or "carg" in low:
        focus = "comprobar las condiciones técnicas y ejecutar la operación sin crear riesgos adicionales"
        evidence = "usar criterios de inspección, sujeción, control de fuentes de ignición y estabilidad"
        situation = "La inspección previa revela una condición mecánica o de sujeción que puede comprometer la carga."
    elif any(token in low for token in ["explos", "gases", "líquidos", "sólidos", "tóxic", "radiact", "corros", "clase 9", "combur"]):
        focus = f"comprender los peligros y controles específicos de {topic.lower()}"
        evidence = "diferenciar propiedades, divisiones, incompatibilidades y acciones iniciales"
        situation = "Durante la operación aparece una señal anormal —olor, temperatura, presión, daño o fuga— asociada con esta clase."
    elif "obligacion" in low or "sancion" in low or "normativ" in low:
        focus = "interpretar las responsabilidades legales aplicables a cada actor de la cadena"
        evidence = "tomar decisiones trazables conforme al Decreto 1079 de 2015 y las NTC asociadas"
        situation = "Una presión operativa exige decidir entre continuar el despacho o corregir un incumplimiento."
    else:
        focus = f"integrar los fundamentos profesionales de {topic.lower()}"
        evidence = "explicar los conceptos y trasladarlos a decisiones seguras en carretera"
        situation = "Antes de iniciar el viaje, el conductor debe validar que la operación cumple los requisitos técnicos y documentales."
    return {"topic": topic, "focus": focus, "evidence": evidence, "situation": situation}


def select_evenly(items: list[dict], count: int) -> list[dict]:
    if len(items) <= count:
        return items
    if count <= 1:
        return [items[0]]
    indexes = {round(i * (len(items) - 1) / (count - 1)) for i in range(count)}
    return [items[i] for i in sorted(indexes)]


def title_for_unit(unit: dict, index: int, used: set[str]) -> str:
    heading = clean_heading(unit.get("heading", ""))
    body_title = derive_title_from_body(unit["body"])
    candidates: list[str] = []
    if heading and len(heading.split()) >= 2 and heading.lower() not in GENERIC_SECTION_TITLES:
        candidates.append(heading)
    if body_title:
        candidates.append(body_title)
    if heading and heading.lower() not in GENERIC_SECTION_TITLES:
        candidates.append(heading)
    if not candidates:
        candidate = derive_title_from_body(unit["body"]) or f"Apartado {index + 1}"
    else:
        candidate = candidates[0]
    base = candidate
    suffix = 2
    while candidate.lower() in used:
        extra = body_title if body_title and body_title != base else f"apartado {suffix}"
        candidate = f"{base} ({extra})" if extra != base else f"{base} — {suffix}"
        suffix += 1
    used.add(candidate.lower())
    return candidate


def key_sentences(units: list[dict], count: int = 4) -> list[str]:
    candidates: list[str] = []
    for unit in units:
        for sentence in re.split(r"(?<=[.!?])\s+", unit["body"]):
            sentence = normalize_text(sentence).strip(" -•")
            if 55 <= len(sentence) <= 220:
                candidates.append(sentence)
                break
    return [item for item in select_evenly([{"body": x} for x in candidates], count) for item in [item["body"]]]


def chunk_cards(text: str, min_cards: int = 8, group: int = 2, prefix: str = "Contenido") -> list[dict]:
    """Construye una lección profesional: marco pedagógico + desarrollo + aplicación."""
    del group  # Se conserva en la firma por compatibilidad con las definiciones.
    profile = lesson_profile(prefix)
    units = content_units(text)
    if len(units) < 4:
        units = merge_short_units(units)

    seen_in_lesson: set[str] = set()
    unique_units: list[dict] = []
    for unit in units:
        if is_garbage_block(unit["body"]):
            continue
        key = re.sub(r"\W+", "", unit["body"].lower())[:180]
        if key in seen_in_lesson:
            continue
        seen_in_lesson.add(key)
        unique_units.append(unit)
    if len(unique_units) < 4:
        unique_units = merge_short_units([u for u in units if not is_garbage_block(u["body"])])

    source_count = max(6, min(10, min_cards))
    selected = select_evenly(unique_units, source_count)
    used_titles = {"propósito y alcance", "resultados de aprendizaje"}
    cards: list[dict] = [
        {
            "title": "Propósito y alcance",
            "body": (
                f"**Propósito:** {profile['focus'].capitalize()}.\n\n"
                f"**Tema central:** {profile['topic']}.\n\n"
                f"**Aplicación profesional:** Esta lección desarrolla criterios para tomar decisiones seguras, "
                f"proteger a las personas, la carga, el vehículo y el ambiente durante el transporte por carretera."
            ),
        },
        {
            "title": "Resultados de aprendizaje",
            "body": (
                f"Al finalizar esta lección, el participante estará en capacidad de:\n\n"
                f"- Explicar los fundamentos de **{profile['topic']}** con lenguaje técnico.\n"
                f"- {profile['evidence'].capitalize()}.\n"
                "- Reconocer condiciones inseguras y detener la operación cuando el riesgo no esté controlado.\n"
                "- Sustentar sus decisiones con la documentación y la normativa aplicable."
            ),
        },
    ]

    for index, unit in enumerate(selected):
        cards.append(
            {
                "title": title_for_unit(unit, index, used_titles),
                "body": unit["body"],
            }
        )

    cards.extend(
        [
            {
                "title": "Aplicación profesional en carretera",
                "body": (
                    f"**Tema evaluado:** {profile['topic']}.\n\n"
                    f"**Situación:** {profile['situation']}\n\n"
                    "**Criterio de actuación:** detenga la actividad si no puede garantizar condiciones seguras; "
                    "identifique la mercancía, consulte la HDS y la tarjeta de emergencia, aísle el peligro, "
                    "informe a la empresa y active el procedimiento definido. No improvise ni intervenga sin EPP, "
                    "capacitación y recursos compatibles con el producto."
                ),
            },
            {
                "title": "Lista de verificación operativa",
                "body": (
                    f"- Confirmar los requisitos específicos de **{profile['topic']}** antes del despacho.\n"
                    "- Verificar la identificación, clasificación y cantidad de la mercancía.\n"
                    "- Contrastar rótulos, número ONU, documentos y condiciones reales de la carga.\n"
                    "- Verificar vehículo, equipos de emergencia, EPP, sujeción y ausencia de fugas o daños.\n"
                    "- Revisar incompatibilidades, restricciones de ruta y contactos de emergencia.\n"
                    "- Registrar y reportar cualquier desviación antes de autorizar la salida."
                ),
            },
            {
                "title": "Síntesis de la lección",
                "body": "\n".join(f"- {sentence}" for sentence in key_sentences(selected))
                or (
                    f"- {profile['focus'].capitalize()}.\n"
                    "- La seguridad depende de identificar el peligro antes de actuar.\n"
                    "- Toda decisión debe apoyarse en la normativa y en información verificable."
                ),
            },
            {
                "title": "Criterio de dominio",
                "body": (
                    f"El participante demuestra dominio de **{profile['topic']}** cuando puede explicar el riesgo, "
                    "identificar la información que debe verificar, seleccionar controles preventivos y describir "
                    "una actuación inicial segura ante una desviación. Si alguna de estas decisiones depende de "
                    "suposiciones, debe volver a consultar esta lección, la HDS y la tarjeta de emergencia."
                ),
            },
        ]
    )
    support_cards = [
        {
            "title": "Errores críticos que deben evitarse",
            "body": (
                f"En **{profile['topic']}** no se debe trabajar con información incompleta, aceptar diferencias "
                "entre la carga y sus documentos, ignorar daños o fugas, mezclar productos sin verificar "
                "compatibilidad ni continuar por presión de tiempo. Una desviación no controlada exige detener, "
                "reportar y corregir antes de proseguir."
            ),
        },
        {
            "title": "Decisión segura y trazable",
            "body": (
                f"Una decisión profesional sobre **{profile['topic']}** debe responder cuatro preguntas: "
                "**¿qué peligro existe?, ¿qué evidencia lo confirma?, ¿qué control exige la normativa? y "
                "¿quién debe ser informado?** La respuesta debe quedar respaldada por documentos, registros de "
                "inspección y comunicaciones con la empresa."
            ),
        },
        {
            "title": "Comunicación operacional",
            "body": (
                f"Al reportar una novedad relacionada con **{profile['topic']}**, comunique ubicación, número ONU, "
                "nombre del producto, clase o división, cantidad, condición del vehículo, presencia de fuga o "
                "incendio, personas afectadas y acciones ya ejecutadas. No minimice ni suponga datos."
            ),
        },
        {
            "title": "Preguntas de autoevaluación",
            "body": (
                f"- ¿Puedo explicar el peligro principal asociado con **{profile['topic']}**?\n"
                "- ¿Sé qué documento consultar antes de tomar una decisión?\n"
                "- ¿Reconozco las condiciones que obligan a detener la operación?\n"
                "- ¿Puedo describir la primera acción segura sin exponerme ni exponer a terceros?"
            ),
        },
        {
            "title": "Responsabilidad en la cadena de transporte",
            "body": (
                f"El control de **{profile['topic']}** no depende únicamente del conductor. Remitente, propietario, "
                "empresa transportadora, destinatario y personal de cargue deben entregar información correcta, "
                "utilizar embalajes y equipos aptos, mantener la trazabilidad y atender las desviaciones dentro de "
                "sus competencias."
            ),
        },
        {
            "title": "Preparación antes del despacho",
            "body": (
                f"Antes de movilizar una carga relacionada con **{profile['topic']}**, revise la documentación, "
                "confirme la ruta y las restricciones, inspeccione el vehículo, verifique el equipo de respuesta, "
                "compruebe la sujeción y asegure que los contactos de emergencia estén disponibles."
            ),
        },
    ]
    existing_titles = {card["title"].lower() for card in cards}
    for support in support_cards:
        if len(cards) >= 12:
            break
        if support["title"].lower() not in existing_titles:
            cards.insert(-2, support)
            existing_titles.add(support["title"].lower())
    return cards


def section_slice(text: str, start_pat: str, end_pat: str | None = None) -> str:
    text = strip_header(text)
    m = re.search(start_pat, text, re.I | re.M)
    if not m:
        return ""
    start = m.start()
    end = len(text)
    if end_pat and end_pat not in {r"$", "$"}:
        m2 = re.search(end_pat, text[m.end() :], re.I | re.M)
        if m2:
            end = m.end() + m2.start()
    return text[start:end]


def merge_short_units(units: list[dict], min_len: int = 90) -> list[dict]:
    """Une fragmentos cortos de PDF/tablas para formar tarjetas legibles."""
    merged: list[dict] = []
    buffer: list[str] = []
    heading = ""

    def flush() -> None:
        nonlocal buffer, heading
        if not buffer:
            return
        body = normalize_text(" ".join(buffer))
        buffer = []
        if len(body) >= min_len:
            merged.append({"heading": heading, "body": body})
            heading = ""

    for unit in units:
        body = unit.get("body", "")
        if len(body) < min_len:
            if unit.get("heading") and not buffer:
                heading = unit["heading"]
            buffer.append(body)
            continue
        flush()
        merged.append(unit)
        heading = ""
    flush()
    return merged or units


def concat(*parts: str) -> str:
    return "\n\n".join(p for p in parts if p.strip())


# --- Fuentes ---
U1 = load("UNIDAD_1.docx.txt")
U2 = load("UNIDAD_2.docx.txt")
U3 = load("UNIDAD_3.docx.txt")
HOR = load("CONTENIDO_INTENSIDAD_HORARIA_20h.pdf.txt")
ASP = load("ASPECTOS_GENERALES.pdf")
SGA = load("Cartilla_SGA.pdf") + "\n\n" + load("txt_CAPACITACION 20 HORAS__MODULO 1__Definicion Sistemas Globalmente Armonizado.txt")
NTC1692 = load("txt_CAPACITACION 20 HORAS__MODULO 1__NTC-1692-Transporte-de-Mercancias-Peligrosas-en-Colombia.txt")
NTC4532 = load("txt_CAPACITACION 20 HORAS__MODULO 1__NTC-4532-Tarjetas-de-Emergencia-para-Transporte-de-Mercancias-Peligrosas.txt")
NORM_DOC = load("txt_CAPACITACION 20 HORAS__MODULO 1__3. Normativa y documentos Transporte.txt")
SST = load("txt_CAPACITACION 20 HORAS__MODULO 1__Normativa de SST.txt")
INSP = load("txt_CAPACITACION 20 HORAS__MODULO 1__Procedimiento-de-inspeccion-de-vehiculos-de-carga.txt")
ETIQ = load("txt_MODULO 3__Etiquetado de Mercancias Peligrosas.txt")
HDS = load("txt_MODULO 3__Manejo-e-Interpretacion Hojas de Seguridad.txt")
MARCO = load("txt_MODULO 3__Marco-Normativo-para-la-Gestion-de-Sustancias-Quimicas-Peligrosas-en-Colombia.txt")
GUIA = load("guia_de_emergencias.pdf")
C1 = load("CLASE_1.pdf")
C2 = load("clase_2.pdf")
C3 = load("CLASE_3.pdf")
C4 = load("CLASE_4.pdf")
C5 = load("CLASE_5.pdf")
C6 = concat(load("CLASE_6_1.pdf"), load("CLASE_6_2.pdf"))
C7 = load("CLASE_7.pdf")
C8 = load("CLASE_8.pdf")
C9 = load("clase_9.pdf")
VAL = concat(
    load("txt_MODULO 1__videos__0. Motivacion-Valores-y-Etica.txt"),
    load("txt_MODULO 1__videos__1. Cultura-de-Seguridad-y-Responsabilidad-Individual.txt"),
    load("txt_MODULO 1__videos__2. Comunicacion-Efectiva-y-Trabajo-en-Equipo.txt"),
    load("txt_MODULO 1__videos__3. Integridad-y-Honestidad.txt"),
    load("txt_MODULO 1__videos__4. Prudencia-y-Prevencion.txt"),
    load("txt_MODULO 1__videos__5. Solidaridad-y-Compromiso-Social.txt"),
)

COURSE = {
    "name": "Transporte de Mercancias Peligrosas",
    "hours": "60 horas",
    "brand": "CEA SERVIAL COLOMBIA",
    "modules": [],
}

MODULE_DEFS = [
    {
        "id": 1,
        "navLabel": "Mod. 1",
        "menuLabel": "General y normativa",
        "title": "CONOCIMIENTOS GENERALES Y NORMATIVA",
        "short": "Marco legal, vehículo, documentos y obligaciones",
        "imageFile": "modulo-1-general.webp",
        "lessons": [
            (
                "1.1 Introducción al curso",
                concat(HOR, section_slice(U1, r"UNIDAD N.1", r"1\.1\.1Definiciones")),
                10,
            ),
            ("1.2 Definiciones y manifiesto", section_slice(U1, r"1\.1\.1Definiciones", r"2\.REQUISITOS"), 10),
            ("1.3 Requisitos del vehículo", section_slice(U1, r"2\.REQUISITOS", r"5\.1\.9"), 12),
            ("1.4 Documentación a bordo", concat(NORM_DOC, NTC4532, section_slice(U1, r"2\.1\.4 Documentación", r"2\.1\.5")), 10),
            ("1.5 Obligaciones de actores", section_slice(U1, r"5\.1\.9 Obligaciones del remitente", r"5\.1\.12"), 12),
            ("1.6 Sanciones y responsabilidad", section_slice(U1, r"5\.1\.13 Sanciones"), 10),
            ("1.7 Cultura de seguridad SERVIAL", concat(SST, VAL, INSP), 10),
        ],
    },
    {
        "id": 2,
        "navLabel": "Mod. 2",
        "menuLabel": "SGA y etiquetado",
        "title": "SGA, CLASIFICACIÓN Y DOCUMENTACIÓN",
        "short": "SGA, ONU, HDS, etiquetas y segregación",
        "imageFile": "modulo-2-sga.webp",
        "lessons": [
            ("2.1 Sistema Globalmente Armonizado", concat(SGA, section_slice(U2, r"Fundamentos de la Reglamentación", r"Clase 1:")), 12),
            ("2.2 Clasificación ONU", section_slice(U2, r"Clases de Peligro, Divisiones", r"Señalización y Etiquetado"), 12),
            ("2.3 Etiquetado y rotulado", concat(ETIQ, section_slice(U2, r"Señalización y Etiquetado", r"Compatibilidad y Segregación")), 12),
            ("2.4 HDS y tarjetas de emergencia", concat(HDS, NTC4532, NTC1692), 10),
            ("2.5 Segregación e incompatibilidad", section_slice(U2, r"Compatibilidad y Segregación", r"COMPORTAMIENTO DE LAS MERCANCIAS"), 12),
            ("2.6 Marco normativo químico", MARCO, 10),
        ],
    },
    {
        "id": 3,
        "navLabel": "Mod. 3",
        "menuLabel": "Clase 1 Explosivos",
        "title": "CLASE 1 — EXPLOSIVOS",
        "short": "Divisiones 1.1 a 1.6, embalaje y emergencias",
        "imageFile": "modulo-3-explosivos.webp",
        "lessons": [
            ("3.1 Definición clase 1", concat(C1, section_slice(U2, r"Clase 1: Explosivos", r"Clase 2:")), 10),
            ("3.2 Divisiones 1.1 a 1.3", section_slice(C1, r"División 1\.1", r"División 1\.4"), 10),
            ("3.3 Divisiones 1.4 a 1.6", section_slice(C1, r"División 1\.4", r"5\. REQUISITOS"), 10),
            ("3.4 Transporte y emergencias", concat(C1, section_slice(U3, r"Clase 1", r"Clase 2") if U3 else ""), 10),
        ],
    },
    {
        "id": 4,
        "navLabel": "Mod. 4",
        "menuLabel": "Clase 2 Gases",
        "title": "CLASE 2 — GASES",
        "short": "Gases comprimidos, licuados y tóxicos",
        "imageFile": "modulo-4-gases.webp",
        "lessons": [
            ("4.1 Definición y estados", concat(C2, section_slice(U2, r"Clase 2: Gases", r"Clase 3:")), 10),
            ("4.2 División 2.1 inflamables", concat(section_slice(U2, r"2\.1", r"2\.2"), section_slice(C2, r"2\.1", r"2\.2")), 10),
            ("4.3 Divisiones 2.2 y 2.3", concat(section_slice(U2, r"2\.2", r"Clase 3"), section_slice(C2, r"2\.2", r"2\.3")), 10),
            ("4.4 GLP y emergencias", concat(C2, section_slice(U3, r"Clase 2", r"Clase 3") if U3 else ""), 10),
        ],
    },
    {
        "id": 5,
        "navLabel": "Mod. 5",
        "menuLabel": "Clase 3 Líquidos",
        "title": "CLASE 3 — LÍQUIDOS INFLAMABLES",
        "short": "Punto de inflamación, cisternas, cargue",
        "imageFile": "modulo-5-liquidos.webp",
        "lessons": [
            ("5.1 Fundamentos clase 3", concat(C3, section_slice(U2, r"Clase 3:", r"Clase 4")), 10),
            ("5.2 Propiedades y riesgos", section_slice(U2, r"Punto de Inflamación", r"Presión de Vapor"), 10),
            ("5.3 Cisternas y operación", concat(C3, section_slice(U2, r"Conductividad Eléctrica", r"Clase 4")), 10),
            ("5.4 Emergencias líquidos", concat(C3, ETIQ), 10),
        ],
    },
    {
        "id": 6,
        "navLabel": "Mod. 6",
        "menuLabel": "Clase 4 Sólidos",
        "title": "CLASE 4 — SÓLIDOS INFLAMABLES",
        "short": "Divisiones 4.1, 4.2 y 4.3",
        "imageFile": "modulo-6-solidos.webp",
        "lessons": [
            ("6.1 Clase 4 general", concat(C4, section_slice(U2, r"Clase 4\.", r"Clase 5")), 10),
            ("6.2 División 4.1", concat(section_slice(U2, r"División 4\.1", r"División 4\.2"), section_slice(C4, r"4\.1", r"4\.2")), 10),
            ("6.3 Divisiones 4.2 y 4.3", concat(section_slice(U2, r"División 4\.2", r"Clase 5"), section_slice(C4, r"4\.2", r"5\. REQUISITOS")), 10),
            ("6.4 Emergencias sólidos", C4, 10),
        ],
    },
    {
        "id": 7,
        "navLabel": "Mod. 7",
        "menuLabel": "Clases 5 y 6",
        "title": "CLASES 5 Y 6 — COMBURENTES Y TÓXICOS",
        "short": "Oxidantes, peróxidos, tóxicos e infecciosas",
        "imageFile": "modulo-7-toxicos.webp",
        "lessons": [
            ("7.1 Clase 5 comburentes", concat(C5, section_slice(U2, r"Clase 5\.", r"Clase 6")), 10),
            ("7.2 Peróxidos orgánicos", concat(section_slice(U2, r"División 5\.2", r"Clase 6"), section_slice(C5, r"5\.2", r"Clase 6")), 10),
            ("7.3 Clase 6.1 tóxicas", concat(C6, section_slice(U2, r"División 6\.1", r"División 6\.2")), 10),
            ("7.4 Clase 6.2 infecciosas", concat(section_slice(U2, r"División 6\.2", r"Clase 7"), section_slice(C6, r"6\.2", r"Clase 7")), 10),
            ("7.5 Emergencias 5 y 6", C6, 10),
        ],
    },
    {
        "id": 8,
        "navLabel": "Mod. 8",
        "menuLabel": "Clases 7 y 8",
        "title": "CLASES 7 Y 8 — RADIOACTIVOS Y CORROSIVOS",
        "short": "Radioprotección, ácidos, bases",
        "imageFile": "modulo-8-corrosivos.webp",
        "lessons": [
            ("8.1 Materiales radiactivos", concat(C7, section_slice(U2, r"Clase 7\.", r"Clase 8")), 10),
            ("8.2 Transporte radiológico", section_slice(U2, r"Radiactiv", r"Clase 8"), 10),
            ("8.3 Sustancias corrosivas", concat(C8, section_slice(U2, r"Clase 8\.", r"Clase 9")), 10),
            ("8.4 Incompatibilidades ácido-base", section_slice(U2, r"Ácidos Fuertes", r"COMPORTAMIENTO"), 10),
            ("8.5 Emergencias 7 y 8", C8, 10),
        ],
    },
    {
        "id": 9,
        "navLabel": "Mod. 9",
        "menuLabel": "Clase 9",
        "title": "CLASE 9 — MERCANCÍAS VARIAS",
        "short": "MP varias, ambiente, operación integrada",
        "imageFile": "modulo-9-emergencias.webp",
        "lessons": [
            ("9.1 Clase 9 fundamentos", concat(C9, section_slice(U2, r"Clase 9\.", r"a\) Fundamentos")), 10),
            ("9.2 Propiedades en transporte", section_slice(U2, r"a\) Propiedades Físico", r"b\) Incompatibilidad"), 12),
            ("9.3 Operación segura integrada", section_slice(U1, r"Operación Segura", r"5\.12"), 10),
        ],
    },
    {
        "id": 10,
        "navLabel": "Mod. 10",
        "menuLabel": "Emergencias y cierre",
        "title": "EMERGENCIAS, PRIMEROS AUXILIOS Y CERTIFICACIÓN",
        "short": "Protocolos, SCI, respuesta coordinada y cierre del curso",
        "imageFile": "modulo-10-emergencias.webp",
        "lessons": [
            ("10.1 Atención inicial", concat(ETIQ, section_slice(GUIA, r".", r".")[:15000] if GUIA else ""), 12),
            ("10.2 Coordinación y SCI", section_slice(GUIA, r"emergenc", r"")[:12000] if GUIA else ETIQ, 12),
            ("10.3 Derrames e incendios", section_slice(GUIA, r"derram", r"")[:15000] if GUIA else ETIQ, 12),
            ("10.4 Primeros auxilios químicos", section_slice(GUIA, r"primeros", r"")[:12000] if GUIA else HDS, 10),
            ("10.5 Recuperación y certificación", concat(HOR, section_slice(U1, r"5\.1\.16")), 10),
        ],
    },
]

COURSE_TOTAL_HOURS = 60


def allocate_module_hours(module_defs, total_hours):
    total_lessons = sum(len(mod["lessons"]) for mod in module_defs)
    raw = [(len(mod["lessons"]) / total_lessons) * total_hours for mod in module_defs]
    ints = [int(h) for h in raw]
    remainder = total_hours - sum(ints)
    order = sorted(range(len(raw)), key=lambda i: raw[i] - int(raw[i]), reverse=True)
    for index in order[:remainder]:
        ints[index] += 1
    return ints


def lesson_duration_label(minutes):
    low = max(45, minutes - 3)
    high = minutes + 3
    return f"{low}–{high} min"


MODULE_HOURS = allocate_module_hours(MODULE_DEFS, COURSE_TOTAL_HOURS)

lesson_id = 0
total_cards = 0
for mod_index, mod in enumerate(MODULE_DEFS):
    mod_out = {
        "id": mod["id"],
        "navLabel": mod["navLabel"],
        "menuLabel": mod["menuLabel"],
        "title": mod["title"],
        "short": mod["short"],
        "imageFile": mod["imageFile"],
        "lessons": [],
    }
    module_hours = MODULE_HOURS[mod_index]
    minutes_per_lesson = round((module_hours * 60) / len(mod["lessons"]))
    for label, source, min_c in mod["lessons"]:
        lesson_id += 1
        if not source.strip():
            source = concat(U2, U3)
        cards = chunk_cards(source, min_cards=min_c, group=2, prefix=label)
        total_cards += len(cards)
        mod_out["lessons"].append(
            {
                "id": lesson_id,
                "file": f"clase{lesson_id}.html",
                "navLabel": label,
                "title": label.split(" ", 1)[-1] if " " in label else label,
                "duration": lesson_duration_label(minutes_per_lesson),
                "moduleId": mod["id"],
                "cards": cards,
                "hasActivities": False,
            }
        )
    # Actividades en última lección del módulo
    if mod_out["lessons"]:
        mod_out["lessons"][-1]["hasActivities"] = True
    COURSE["modules"].append(mod_out)

COURSE["stats"] = {
    "modules": len(MODULE_DEFS),
    "lessons": lesson_id,
    "cards": total_cards,
}

OUT.write_text(json.dumps(COURSE, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Generado {OUT}: {lesson_id} lecciones, {total_cards} tarjetas, {len(MODULE_DEFS)} modulos")
