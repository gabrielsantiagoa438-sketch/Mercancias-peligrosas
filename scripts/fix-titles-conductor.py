#!/usr/bin/env python3
"""Corrige títulos para conductores: sin 'Punto clave', sin (2)(3), títulos claros."""
from __future__ import annotations

import json
import re
from pathlib import Path

COURSE_JSON = Path(__file__).resolve().parent / "course-data.json"

# Títulos fijos por lección y posición de tarjeta (1-based, solo tarjetas de contenido).
LESSON_CARD_TITLES: dict[tuple[int, int], str] = {
    (1, 3): "Plan del curso de 60 horas",
    (1, 4): "Normativa colombiana: Decreto 1079 de 2015",
    (1, 5): "Documentos obligatorios del conductor y la carga",
    (1, 6): "Cargue, descargue y acomodación de la carga",
    (1, 7): "Sujeción y amarre de la carga",
    (1, 8): "Sistema Globalmente Armonizado (SGA)",
    (1, 9): "Peligros según la clase de mercancía",
    (1, 10): "Hoja de seguridad del producto (HDS)",
    (1, 11): "Prevención y manejo de incidentes",
    (1, 12): "Normativa vigente para transporte de MP",
}

FIXED = {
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
    "repaso práctico para el conductor",
    "información complementaria",
}

# Orden importa: patrones más específicos primero.
BODY_TITLE_RULES: list[tuple[str, str]] = [
    (r"CONTENIDO E INTENSIDAD HORARIA|curso básico obligatorio de transporte", "Plan del curso de 60 horas"),
    (r"Sección 8 del Capítulo 7|SECCIÓN 8 DEL CAPÍTULO 7", "Normativa colombiana para transporte de MP"),
    (r"Documentación del Vehículo.*Licencia de Conducción|Licencia de Conducción.*Manifiesto", "Documentos obligatorios del conductor y la carga"),
    (r"cargue, descargue y técnicas de acomodación|Cargue y descargue seguro", "Cargue, descargue y acomodación de la carga"),
    (r"Principios Fundamentales de la Sujeción|Dispositivos de Sujeción", "Sujeción y amarre de la carga"),
    (r"Globalmente Armonizado|SGA \(Decreto", "Sistema Globalmente Armonizado (SGA)"),
    (r"Clases de peligro, divisiones y números", "Clases ONU, divisiones y número UN"),
    (r"Peligros asociados según la clase", "Peligros según la clase de mercancía"),
    (r"incompatibilidades y descomposición", "Incompatibilidades entre productos"),
    (r"Manejo e interpretación de las Hojas de Seguridad|Hoja de Seguridad \(MSDS", "Hoja de seguridad del producto (HDS)"),
    (r"Prevención de riesgos y manejo de incidentes", "Prevención y manejo de incidentes"),
    (r"Manifiesto de carga:", "Manifiesto de carga"),
    (r"Registro Nacional de Transporte", "Registro Nacional de Transporte de Carga"),
    (r"requisitos para la unidad de transporte", "Requisitos del vehículo para transportar MP"),
    (r"Licencia de Conducción", "Licencia de conducción requerida"),
    (r"Equipo de Protección Personal|EPP", "Equipo de protección personal (EPP)"),
    (r"Limitador de velocidad", "Limitador de velocidad"),
    (r"Incumplimiento de las obligaciones", "Sanciones por incumplir la norma de MP"),
    (r"Texto: Incluye el número", "Número de clase en la etiqueta"),
    (r"Impacto: Indican el rango de temperatura", "Punto de fusión y ebullición"),
    (r"Impacto: Mide la tendencia", "Presión de vapor del producto"),
    (r"Impacto: Especialmente crítica para líquidos", "Riesgo de chispa estática en cisternas"),
    (r"Listas Oficiales:", "Lista ONU — Libro Naranja"),
    (r"Marcas Especiales:", "Marcas especiales en envases y vehículos"),
    (r"División 6\.1:", "Sustancias tóxicas — División 6.1"),
    (r"Clase 3 1\. INTRODUCCIÓN|líquidos inflamables", "Líquidos inflamables — introducción"),
    (r"5\. REQUISITOS PARA el transporte", "Requisitos para transportar esta mercancía"),
    (r"6\. EMERGENCIAS", "Qué hacer en una emergencia"),
    (r"Definiciones\. Manifiesto", "Definiciones y manifiesto de carga"),
    (r"Seguridad y Salud en el Trabajo|SST", "Seguridad y salud en el trabajo (SST)"),
    (r"Plan de Contingencia", "Plan de contingencia y emergencias"),
    (r"Etiquetado|rotulado", "Etiquetas y rótulos del vehículo"),
    (r"Compatibilidad y Segregación|segregación", "Separar cargas incompatibles"),
    (r"Primeros auxilios", "Primeros auxilios en exposición química"),
    (r"Explosivos transporte|Clase 1", "Explosivos — Clase 1"),
    (r"Gases transporte|Clase 2", "Gases — Clase 2"),
    (r"GLOSARIO", "Glosario de términos"),
    (r"Repaso para el conductor", "Repaso práctico para el conductor"),
    (r"los gases se consideran mercancías peligrosas Clase 2", "Gases — Clase 2 y sus divisiones"),
    (r"Clase 5 tiene dos divisiones|sustancias comburentes y clase 5\.2", "Clase 5: comburentes y peróxidos orgánicos"),
    (r"Clase 4 se clasifican en|mercancías peligrosas de la Clase 4", "Clase 4 — divisiones y tipos de riesgo"),
    (r"SUSTANCIAS DE COMBUSTIÓN ESPONTÁNEA|combustión espontánea", "Combustión espontánea — División 4.2"),
    (r"Sustancias corrosivas transporte|Clase 8", "Sustancias corrosivas — Clase 8"),
    (r"Explosivos transporte de mercancías|Clase 1", "Explosivos — Clase 1"),
    (r"libro Naranja de Naciones Unidas", "Definición según el Libro Naranja ONU"),
    (r"Contenedores Intermoda", "Números de peligro en contenedores intermodales"),
    (r"Número UN \(Naciones Unidas\)", "Número UN y nombre técnico"),
    (r"SECCIÓN 4: Primeros auxilios", "Secciones de la hoja de seguridad (HDS)"),
    (r"Etiquetas de Productos Químicos", "Etiquetas de productos químicos"),
    (r"Número de la ONU", "Número ONU en la unidad de transporte"),
    (r"Lecciones Aprendidas|post-incidente", "Lecciones aprendidas tras un incidente"),
    (r"Tabla 2 - Materiales Reactivos", "Materiales reactivos con agua — Tabla 2"),
    (r"contacto con el agua, desprenden gases inflamables", "Sustancias que desprenden gases con agua"),
    (r"Corrosividad Sustancias", "Corrosividad de sustancias químicas"),
    (r"enfriamiento desde un lugar distante", "Enfriamiento seguro en emergencias"),
    (r"No cumplir con las rutas establecidas", "Rutas y restricciones horarias"),
    (r"Delimite y señalice la zona de riesgo", "Delimitar y señalizar la zona de riesgo"),
    (r"No movilizar simultáneamente", "Cargas que no deben transportarse juntas"),
    (r"No se aproxime a la zona sin equipo", "No ingresar sin EPP adecuado"),
    (r"Accidentes catastróficos", "Riesgos de accidentes catastróficos"),
    (r"Generación de gas hidrógeno", "Reacción con agua: gas hidrógeno"),
    (r"procedimiento clásico de atención", "Procedimiento de atención en emergencias"),
    (r"PeligroKemler|Identificación del Peligro", "Número Kemler en la señalización"),
    (r"polvo\) se infl.*aman", "Polvos que se inflaman con facilidad"),
]


def clean(text: str) -> str:
    text = text.replace("\u00ad", "")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def strip_bad_prefix_suffix(title: str) -> str:
    title = re.sub(r"(?i)^punto clave:\s*", "", title)
    title = re.sub(r"\s\(\d+\)$", "", title)
    title = re.sub(r"^\d+(?:\.\d+)*\.?\s*", "", title)
    title = title.strip(" .:-–—")
    return title


def capitalize_title(title: str) -> str:
    title = title.strip()
    if not title:
        return title
    return title[0].upper() + title[1:]


def looks_like_garbage(title: str) -> bool:
    if re.search(r"\b(Regulan|Asociadas|Exige Cumplir|Determina Métodos|Busca Elevar|cilidad en)\b", title):
        return True
    if re.search(r"— (aplicación práctica|en carretera)$", title):
        return True
    if title.startswith("»"):
        return True
    words = title.split()
    caps = sum(1 for w in words if w[:1].isupper())
    return len(words) >= 3 and caps == len(words) and title not in {
        "Sistema Globalmente Armonizado (SGA)",
        "Equipo de Protección Personal (EPP)",
    }


def is_truncated(title: str) -> bool:
    if len(title) >= 85:
        return True
    if re.search(r"\s[a-z]\s", title, re.I):
        return True
    if re.search(r"\s(infl|clasifi|desg|qu\s|v\s)\s", title, re.I):
        return True
    if re.search(r"\s[a-z]{1,2}$", title, re.I):
        return True
    fragments = (
        "consid", "Intermoda", "carg", "incendi", "acce", "fort", "automotores de carg",
        " se conside", " por p", " Kemler)", " fabricadas (o", " divisiones",
    )
    return any(title.endswith(f) or f in title for f in fragments)


def is_weak_title(title: str) -> bool:
    low = title.lower()
    if not title or len(title) < 8:
        return True
    if low.startswith("punto clave"):
        return True
    if re.search(r"\s\(\d+\)$", title):
        return True
    if re.match(r"^\d+\s+sección", low):
        return True
    if "sección 8 del capítulo 7 del título 1 parte 2" in low and len(title) > 60:
        return True
    if title.endswith(" del Decreto") or title.endswith(" Documentación del Vehíc"):
        return True
    if re.match(r"^7\.\s*ntc", low):
        return True
    if low in {"contexto y alcance", "conceptos fundamentales", "identificación del peligro"}:
        return True
    if re.match(r"^(no |»|•|-\s)", low):
        return True
    if re.search(r"\bsección\s+\d", low) and len(title) > 40:
        return True
    if "transporte de mercancías peligrosas en vehículos automotores" in low:
        return True
    if re.match(r"^división\s", low) and len(title) > 45:
        return True
    if re.match(r"^en estos casos,", low):
        return True
    if is_truncated(title):
        return True
    if looks_like_garbage(title):
        return True
    return False


def title_from_body(body: str) -> str:
    body = clean(body)
    for pattern, title in BODY_TITLE_RULES:
        if re.search(pattern, body, re.I):
            return title

    division = re.search(
        r"Divisi[oó]n\s*(\d+\.\d+)\.?\s*([^.\n:]{8,55})",
        body,
        re.I,
    )
    if division:
        label = clean(division.group(2)).rstrip(".")
        return f"{label} — División {division.group(1)}"[:90]

    clase = re.search(
        r"(?:CLASE|Clase)\s*(\d+(?:\.\d+)?)\.?\s*([A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ\s]{6,45})",
        body,
    )
    if clase:
        label = clean(clase.group(2)).title()
        return f"{label} — Clase {clase.group(1)}"[:90]

    colon = re.match(r"^([^:\n]{8,70}):\s", body)
    if colon:
        term = clean(colon.group(1))
        if not re.match(r"^(impacto|texto|clase \d+ 1)", term, re.I):
            return term[:85]

    sentence = re.match(r"^([^.!?]{12,75})[.!?]", body)
    if sentence:
        phrase = clean(sentence.group(1))
        if 3 <= len(phrase.split()) <= 12:
            return phrase[:85]

    words = [w for w in re.findall(r"[A-Za-zÁÉÍÓÚáéíóúñÑ]{4,}", body) if w.lower() not in {"para", "como", "debe", "esta", "este"}][:4]
    if len(words) >= 2:
        return " ".join(words).title()[:85]

    return "Tema de la lección"


def normalize_final_title(title: str) -> str:
    title = re.sub(r"( — en carretera)+", "", title)
    title = re.sub(r"( — revisión del conductor)+", "", title)
    title = re.sub(r"( — aplicación práctica)+", "", title)
    return clean(title)[:90]


def unique_title(title: str, body: str, used: set[str]) -> str:
    title = normalize_final_title(strip_bad_prefix_suffix(title))
    if is_weak_title(title):
        title = title_from_body(body)

    title = normalize_final_title(title)
    if title.lower() not in used:
        used.add(title.lower())
        return title

    extra = normalize_final_title(title_from_body(body))
    if extra != title and extra.lower() not in used:
        used.add(extra.lower())
        return extra

    for alt in [" — repaso", " — detalle", " — complemento"]:
        candidate = f"{title}{alt}"
        if candidate.lower() not in used:
            used.add(candidate.lower())
            return candidate

    words = [w for w in re.findall(r"[A-Za-zÁÉÍÓÚáéíóúñÑ]{5,}", body) if w.lower() not in used][:1]
    if words:
        final = f"{title}: {words[0].capitalize()}"
        if final.lower() not in used:
            used.add(final.lower())
            return final[:90]

    return title


def rewrite_body_snippet(body: str) -> str:
    body = clean(body)
    replacements = {
        "CONTENIDO E INTENSIDAD HORARIA DEL CURSO ACTUALIZACIÓN DE TRANSPORTAN MERCANCÍAS PELIGROSAS": (
            "El curso básico obligatorio de transporte de mercancías peligrosas tiene **60 horas**, "
            "según la Resolución 1223 de 2014. Incluye factor humano (5 h), conocimientos generales (20 h), "
            "formación específica (20 h) e instrucción en seguridad (15 h)."
        ),
        "6 Sección 8 del Capítulo 7 del Título 1 Parte 2 Libro 2 del Decreto número 1079 de 2015": (
            "El **Decreto 1079 de 2015** y las **NTC** asociadas regulan el transporte terrestre de mercancías "
            "peligrosas en Colombia. Usted debe conocer estas normas y cumplirlas en cada viaje."
        ),
        "1.1 SECCIÓN 8 DEL CAPÍTULO 7 DEL TÍTULO 1 PARTE 2 LIBRO 2 DEL DECRETO NÚMERO 1079 DE 2015": (
            "La normativa exige cumplir el **Decreto 1079 de 2015** y las **NTC vigentes** para el transporte "
            "de mercancías peligrosas. Revise siempre la versión actualizada antes de operar."
        ),
    }
    for old, new in replacements.items():
        if old.lower() in body.lower() or body.upper().startswith(old[:30].upper()):
            return new
    return body


def main() -> None:
    course = json.loads(COURSE_JSON.read_text(encoding="utf-8"))
    fixed_count = 0

    for module in course["modules"]:
        for lesson in module["lessons"]:
            used: set[str] = {k for k in FIXED}
            for card_index, card in enumerate(lesson["cards"], start=1):
                low = card["title"].lower()
                if low in FIXED:
                    continue

                old = card["title"]
                card["body"] = rewrite_body_snippet(card["body"])

                override = LESSON_CARD_TITLES.get((lesson["id"], card_index))

                if override:
                    card["title"] = override
                else:
                    new_title = capitalize_title(unique_title(old, card["body"], used))
                    # Segunda pasada: si sigue débil, forzar desde cuerpo.
                    if is_weak_title(new_title):
                        new_title = capitalize_title(title_from_body(card["body"]))
                        new_title = unique_title(new_title, card["body"], used)
                    card["title"] = new_title

                if card["title"] != old:
                    fixed_count += 1

    COURSE_JSON.write_text(json.dumps(course, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Títulos corregidos: {fixed_count}")


if __name__ == "__main__":
    main()
