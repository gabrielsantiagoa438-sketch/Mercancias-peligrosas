# Dangerous Goods Course — Source Extraction Summary

Extraction script: `scripts/extract_sources.py`
Output folder: `scripts/source-extracts/`
Manifest: `scripts/source-extracts/_manifest.tsv`

## Recommended 9-module structure (20 h regulatory alignment)

Aligned with **CONTENIDO E INTENSIDAD HORARIA 20h** (6 h general + 8 h specific + 6 h safety/emergencies), **UNIDAD 1–3**, and **CLASE 1–9** cartillas.

| Module | Title | Primary sources |
|--------|--------|-----------------|
| 1 | Conocimientos generales del transporte de mercancías peligrosas | UNIDAD_1, CONTENIDO 20h (bloque 6 h), txt normativa/inspección/SST, videos cultura seguridad |
| 2 | SGA, clasificación, etiquetado y documentación de emergencia | Cartilla_SGA, txt SGA/NTC-1692/NTC-4532, MODULO 3 (HDS, etiquetado, marco normativo) |
| 3 | Clase 1 — Explosivos | CLASE_1.pdf, UNIDAD 2 (divisiones 1.x) |
| 4 | Clase 2 — Gases | clase_2.pdf, divisiones 2.x |
| 5 | Clase 3 — Líquidos inflamables | CLASE_3.pdf |
| 6 | Clase 4 — Sólidos inflamables y reacciones peligrosas | CLASE_4.pdf, divisiones 4.x |
| 7 | Clase 5 y 6 — Comburentes, tóxicos e infecciosas | CLASE_5.pdf, CLASE_6_1.pdf, CLASE_6_2.pdf |
| 8 | Clase 7 y 8 — Materiales radioactivos y sustancias corrosivas | CLASE_7.pdf, CLASE_8.pdf |
| 9 | Clase 9, emergencias, primeros auxilios y cierre | clase_9.pdf, guia_de_emergencias.pdf, NORMAS_DE_TTO (valores/vial), protocolos UNIDAD 2/3 §3.x |

## Files successfully extracted (36 + NORMAS re-processed)

See `_manifest.tsv` for full paths.

### Priority PDFs/DOCX
- ASPECTOS_GENERALES.pdf, CLASE_1–8 PDFs, clase_9.pdf, clase_2.pdf
- guia_de_emergencias.pdf, Cartilla_SGA.pdf
- CONTENIDO_INTENSIDAD_HORARIA_20h.pdf.txt
- UNIDAD_1/2/3.docx.txt (UNIDAD 3 from `MERCANCIAS\MODULO 3\`)
- NORMAS_DE_TTO.doc.txt (RTF stripped via striprtf)

### All MERCANCIAS .txt copies (18 files)
Prefixed `txt_` under source-extracts.

## Notes
- Many **CLASE** PDFs are InDesign exports; extracted text includes cartilla boilerplate—pair with UNIDAD 2/3 and MODULO txt for teachable narrative.
- **guia de emergencias.pdf** is large (~835k chars extracted)—primary reference for Module 9.
