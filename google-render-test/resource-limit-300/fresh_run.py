"""Replace the run identifier in HTML resource URLs and measurement labels."""
from pathlib import Path
import re
import sys

if len(sys.argv) != 2 or not re.fullmatch(r"[A-Za-z0-9_-]{1,64}", sys.argv[1]):
    raise SystemExit("Usage: python3 fresh_run.py run02")
run = sys.argv[1]
for name in ("index.html", "css.html", "control.html"):
    path = Path(__file__).resolve().parent / name
    html = path.read_text(encoding="utf-8")
    html = re.sub(r"\?run=[A-Za-z0-9_-]+", "?run=" + run, html)
    html = re.sub(r"Run: [A-Za-z0-9_-]+", "Run: " + run, html)
    path.write_text(html, encoding="utf-8")
print("Updated all three pages for run", run)
