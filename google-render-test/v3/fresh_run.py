"""Replace the run identifier in HTML resource URLs and measurement labels."""
from pathlib import Path
import re
import sys

if len(sys.argv) != 2 or not re.fullmatch(r"[A-Za-z0-9_-]{1,64}", sys.argv[1]):
    raise SystemExit("Usage: python3 fresh_run.py run02")
run = sys.argv[1]
for name in ("index.html", "css.html", "control.html", "js-absolute.html", "css-absolute.html", "js-third-party.html", "css-third-party.html"):
    path = Path(__file__).resolve().parent / name
    html = path.read_text(encoding="utf-8")
    token = run + ("-third-party" if "-third-party" in name else "-absolute" if "-absolute" in name else "")
    html = re.sub(r"\?run=[A-Za-z0-9_-]+", "?run=" + token, html)
    html = re.sub(r"Run: [A-Za-z0-9_-]+", "Run: " + token, html)
    path.write_text(html, encoding="utf-8")
print("Updated all seven pages for run", run)
