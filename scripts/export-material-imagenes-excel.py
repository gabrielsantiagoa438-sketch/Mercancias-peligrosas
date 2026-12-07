#!/usr/bin/env python3
"""Exporta el catálogo de material-imagenes.html a Excel."""

from __future__ import annotations

import re
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parent.parent
HTML_PATH = ROOT / "material-imagenes.html"
OUTPUT_PATH = ROOT / "material-imagenes-catalogo.xlsx"

CARD_PATTERN = re.compile(
    r'<article class="card ai-catalog-card">'
    r'.*?<span class="card-index">(\d+)</span><h2>([^<]+)</h2>'
    r'.*?<span class="ai-placeholder-badge">([^<]+)</span>'
    r'.*?<strong>Nombre:</strong> <code>([^<]+)</code>'
    r'.*?<strong>Ruta completa:</strong> <code>([^<]+)</code>'
    r'.*?<strong>Prompt base:</strong>\s*(.*?)\s*</p>'
    r'.*?<strong>Ubicación:</strong>\s*([^·<]+)',
    re.DOTALL,
)

HEADERS = [
    "Nº",
    "Título",
    "Estado",
    "Nombre archivo",
    "Ruta completa",
    "Prompt base",
    "Ubicación",
    "Formato requerido",
]


def parse_catalog(html: str) -> list[dict[str, str]]:
    rows: list[dict[str, str]] = []
    for match in CARD_PATTERN.finditer(html):
        rows.append(
            {
                "numero": match.group(1).strip(),
                "titulo": match.group(2).strip(),
                "estado": match.group(3).strip(),
                "nombre": match.group(4).strip(),
                "ruta": match.group(5).strip(),
                "prompt": re.sub(r"\s+", " ", match.group(6)).strip(),
                "ubicacion": match.group(7).strip(),
                "formato": "JPG 16:9",
            }
        )
    return rows


def autosize_columns(ws, widths: dict[int, int]) -> None:
    for col_idx, width in widths.items():
        ws.column_dimensions[get_column_letter(col_idx)].width = width


def build_workbook(rows: list[dict[str, str]]) -> Workbook:
    wb = Workbook()

    info = wb.active
    info.title = "Información"
    info["A1"] = "Guía de imágenes IA — Transporte de Mercancías Peligrosas"
    info["A1"].font = Font(bold=True, size=14)
    info["A3"] = "Total de espacios visuales"
    info["B3"] = len(rows)
    info["A4"] = "Relación"
    info["B4"] = "16:9 horizontal"
    info["A5"] = "Formato"
    info["B5"] = "JPG"
    info["A6"] = "Estilo"
    info["B6"] = "Realista, técnico y profesional"
    info["A7"] = "Evitar"
    info["B7"] = "Texto, marcas de agua y logotipos inventados"
    info["A9"] = "Fuente"
    info["B9"] = "material-imagenes.html"
    for row in range(3, 10):
        info[f"A{row}"].font = Font(bold=True)
    info.column_dimensions["A"].width = 28
    info.column_dimensions["B"].width = 60

    ws = wb.create_sheet("Catálogo de imágenes")
    header_fill = PatternFill("solid", fgColor="003893")
    header_font = Font(bold=True, color="FFFFFF")

    for col, header in enumerate(HEADERS, start=1):
        cell = ws.cell(row=1, column=col, value=header)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)

    for row_idx, item in enumerate(rows, start=2):
        values = [
            item["numero"],
            item["titulo"],
            item["estado"],
            item["nombre"],
            item["ruta"],
            item["prompt"],
            item["ubicacion"],
            item["formato"],
        ]
        for col_idx, value in enumerate(values, start=1):
            cell = ws.cell(row=row_idx, column=col_idx, value=value)
            cell.alignment = Alignment(vertical="top", wrap_text=col_idx in (2, 6))

    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:{get_column_letter(len(HEADERS))}{len(rows) + 1}"
    autosize_columns(
        ws,
        {
            1: 6,
            2: 34,
            3: 22,
            4: 34,
            5: 42,
            6: 72,
            7: 18,
            8: 14,
        },
    )

    return wb


def main() -> None:
    if not HTML_PATH.exists():
        raise SystemExit(f"No se encontró {HTML_PATH}")

    html = HTML_PATH.read_text(encoding="utf-8")
    rows = parse_catalog(html)
    if not rows:
        raise SystemExit("No se encontraron registros en material-imagenes.html")

    wb = build_workbook(rows)
    wb.save(OUTPUT_PATH)
    print(f"Excel generado: {OUTPUT_PATH}")
    print(f"Registros exportados: {len(rows)}")


if __name__ == "__main__":
    main()
