"""Extract text from dangerous goods course source documents."""
from __future__ import annotations

import re
import shutil
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

OUT = Path(r"C:\Users\walte\OneDrive\Desktop\aula virtual SERVIAL\mercanciasPeligrosas\scripts\source-extracts")
MERCANCIAS = Path(r"C:\ESCRITORIO\Desktop\sitios\cotransvial.com.co\CURSOS\MERCANCIAS")
MP = Path(r"C:\ESCRITORIO\Desktop\sitios\cotransvial.com.co\CURSOS\mercancias peligrosas")
CAP20 = MERCANCIAS / "CAPACITACION 20 HORAS"

OUT.mkdir(parents=True, exist_ok=True)

results: list[tuple[str, str, str]] = []  # status, source, out_name


def safe_name(path: Path) -> str:
    stem = re.sub(r"[^\w\-.]+", "_", path.stem)[:120]
    return f"{stem}.txt"


def extract_pdf(path: Path) -> str:
    from pypdf import PdfReader
    reader = PdfReader(str(path))
    parts = []
    for i, page in enumerate(reader.pages):
        try:
            t = page.extract_text() or ""
        except Exception as e:
            t = f"[page {i+1} extract error: {e}]"
        parts.append(t)
    return "\n\n".join(parts)


def extract_docx(path: Path) -> str:
    with zipfile.ZipFile(path) as zf:
        xml = zf.read("word/document.xml")
    root = ET.fromstring(xml)
    ns = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
    paras = []
    for p in root.iter("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}p"):
        texts = []
        for t in p.iter("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}t"):
            if t.text:
                texts.append(t.text)
            if t.tail:
                texts.append(t.tail)
        line = "".join(texts).strip()
        if line:
            paras.append(line)
    return "\n\n".join(paras)


def extract_doc(path: Path) -> str:
    # Try Word COM on Windows
    try:
        import win32com.client  # type: ignore
        word = win32com.client.Dispatch("Word.Application")
        word.Visible = False
        doc = word.Documents.Open(str(path.resolve()))
        text = doc.Content.Text
        doc.Close(False)
        word.Quit()
        return text.replace("\r", "\n")
    except Exception as e1:
        pass
    # Fallback: crude binary text extraction
    data = path.read_bytes()
    chunks = re.findall(rb"[\x20-\x7e\xc0-\xff]{8,}", data)
    decoded = []
    for c in chunks:
        try:
            decoded.append(c.decode("latin-1"))
        except Exception:
            continue
    if decoded:
        return "\n".join(decoded)
    return f"[Could not extract .doc: {path.name}]"


def write_extract(source: Path, text: str, label: str | None = None) -> None:
    name = label or safe_name(source)
    out_path = OUT / name
    header = f"SOURCE: {source}\n{'='*72}\n\n"
    out_path.write_text(header + text, encoding="utf-8", errors="replace")
    results.append(("ok", str(source), out_path.name))


def fail(source: Path, msg: str) -> None:
    results.append(("fail", str(source), msg))


def try_extract(path: Path, label: str | None = None) -> None:
    if not path.exists():
        fail(path, "not found")
        return
    try:
        suf = path.suffix.lower()
        if suf == ".pdf":
            text = extract_pdf(path)
        elif suf == ".docx":
            text = extract_docx(path)
        elif suf == ".doc":
            text = extract_doc(path)
        elif suf == ".txt":
            text = path.read_text(encoding="utf-8", errors="replace")
        else:
            fail(path, f"unsupported {suf}")
            return
        write_extract(path, text, label)
    except Exception as e:
        fail(path, str(e))


def find_one(base: Path, pattern: str) -> Path | None:
    matches = list(base.rglob(pattern))
    if not matches:
        return None
    # prefer exact name match case-insensitive
    pat_lower = pattern.lower()
    for m in matches:
        if m.name.lower() == pat_lower:
            return m
    return matches[0]


# --- Priority PDFs (mercancias peligrosas) ---
pdf_jobs = [
    ("ASPECTOS_GENERALES.pdf", MP / "aspectos generales" / "ASPECTOS_GENERALES.pdf"),
    ("CLASE_1.pdf", MP / "CLASE_1.pdf"),
    ("clase_2.pdf", MP / "CLASE2" / "clase_2.pdf"),
    ("CLASE_3.pdf", MP / "clase 3" / "CLASE_3.pdf"),
    ("CLASE_4.pdf", MP / "clase 4" / "CLASE_4.pdf"),
    ("CLASE_5.pdf", MP / "clase 5" / "CLASE_5.pdf"),
    ("CLASE_6_1.pdf", MP / "clase 6" / "CLASE_6_1.pdf"),
    ("CLASE_6_2.pdf", MP / "clase 6" / "CLASE_6_2.pdf"),
    ("CLASE_7.pdf", MP / "clase 7" / "CLASE_7.pdf"),
    ("CLASE_8.pdf", MP / "clase 8" / "CLASE_8.pdf"),
    ("clase_9.pdf", MP / "clase 9" / "clase_9.pdf"),
    ("guia_de_emergencias.pdf", MP / "guia de emergencias.pdf"),
    ("Cartilla_SGA.pdf", MP / "06-10-2022 Cartilla SGA.pdf"),
]

for label, p in pdf_jobs:
    if not p.exists():
        alt = find_one(MP, p.name)
        p = alt or p
    try_extract(p, label)

# CONTENIDO horaria
contenido = CAP20 / "CONTENIDO E INTENSIDAD HORARIA DEL CURSO BÁSICO OBLIGATORIO DE TRANSPORTAN MERCANCÍAS PELIGROSAS 20h.pdf"
if not contenido.exists():
    found = list(CAP20.glob("CONTENIDO E INTENSIDAD HORARIA*.pdf"))
    contenido = found[0] if found else contenido
try_extract(contenido, "CONTENIDO_INTENSIDAD_HORARIA_20h.pdf.txt")

# NORMAS DE TTO
try_extract(MP / "NORMAS DE TTO.doc", "NORMAS_DE_TTO.doc.txt")

# UNIDAD docx from CAPACITACION 20 HORAS
unidad_files = [
    ("UNIDAD_1.docx.txt", CAP20 / "MODULO 1" / "UNIDAD 1. CONOCIMIENTO GENERALES ASOCIADOS AL TRANSPORTE.docx"),
    ("UNIDAD_2.docx.txt", CAP20 / "MODULO2" / "UNIDAD 2.  FORMACION ESPECIFICA EN MERCANCIAS PELIGROSAS.docx"),
]
# UNIDAD 3 may only be in MODULO 3 folder
u3_cap = CAP20 / "MODULO3"
u3_mod = MERCANCIAS / "MODULO 3" / "UNIDAD 3.  FORMACION ESPECIFICA EN MERCANCIAS PELIGROSAS.docx"
if (u3_cap / "UNIDAD 3.  FORMACION ESPECIFICA EN MERCANCIAS PELIGROSAS.docx").exists():
    unidad_files.append(("UNIDAD_3.docx.txt", u3_cap / "UNIDAD 3.  FORMACION ESPECIFICA EN MERCANCIAS PELIGROSAS.docx"))
else:
    unidad_files.append(("UNIDAD_3.docx.txt", u3_mod))

for label, p in unidad_files:
    try_extract(p, label)

# All .txt under MERCANCIAS
for txt in sorted(MERCANCIAS.rglob("*.txt")):
    rel = txt.relative_to(MERCANCIAS)
    label = "txt_" + str(rel).replace("\\", "__").replace("/", "__")
    if len(label) > 180:
        label = safe_name(txt).replace(".txt", "_copy.txt")
    out_file = OUT / (label if label.endswith(".txt") else label + ".txt")
    if out_file.exists():
        continue
    try_extract(txt, out_file.name)

# Manifest
manifest_lines = []
for status, src, info in results:
    manifest_lines.append(f"{status}\t{info}\t{src}")
(OUT / "_manifest.tsv").write_text("\n".join(manifest_lines), encoding="utf-8")

ok = sum(1 for r in results if r[0] == "ok")
fail_n = sum(1 for r in results if r[0] == "fail")
print(f"Done: {ok} ok, {fail_n} failed, output -> {OUT}")
for status, src, info in results:
    if status == "fail":
        print(f"  FAIL: {info} | {src}")
