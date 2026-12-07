from pathlib import Path
import re
OUT = Path(r"C:\Users\walte\OneDrive\Desktop\aula virtual SERVIAL\mercanciasPeligrosas\scripts\source-extracts")
c = (OUT / "CONTENIDO_INTENSIDAD_HORARIA_20h.pdf.txt").read_text(encoding="utf-8", errors="replace")
lines = c.splitlines()
for i, line in enumerate(lines):
    s = line.strip()
    if re.fullmatch(r"\d{1,2}", s):
        block = " | ".join(x.strip() for x in lines[max(0,i-4):i+5] if x.strip())
        print(block[:250])
        print("---")
