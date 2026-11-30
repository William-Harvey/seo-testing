"""Generate render-test pages with a chosen number of brand-new JS or CSS files, plus a result beacon.

Usage (from this folder):  python3 make_test.py run03 js:50 js:100 js:249 js:250 js:251 js:300 js:500
Each spec kind:count creates
  <kind>-<count>-<run>.html      the test page (nav links to the other pages made in the same call)
  <kind>-<count>-<run>/          its own folder of square-NNN.<kind> files, used by no other page
Pages, squares and styles copy js_complete.html / css_complete.html, so only the count differs.

Beacon: after window load, and again 5 seconds later, the page requests
  /google-render-test/beacon/<page>/<stage>/<green count>/<hex bitmap of green squares>
The path 404s, but the request is recorded in the CDN logs, so the logs show what Google's renderer ran.
Bit i of the bitmap (most significant first, square 1 = first bit) is 1 when square i is green.
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
TEMPLATE = {"js": "js_complete.html", "css": "css_complete.html"}
SRC = {"js": os.path.join(HERE, "js", "square-001.js"), "css": os.path.join(HERE, "css", "square-001.css")}

run = sys.argv[1]
if not re.fullmatch(r"run\d{2,}", run):
    raise SystemExit("first argument must be a run label like run03")
specs = []
for a in sys.argv[2:]:
    kind, n = a.split(":")
    if kind not in TEMPLATE or not (1 <= int(n) <= 999):
        raise SystemExit(f"bad spec {a}; use js:N or css:N with N 1-999")
    specs.append((kind, int(n)))
if not specs:
    raise SystemExit(__doc__)

names = [f"{k}-{n:03d}-{run}" for k, n in specs]
labels = [f"{'JavaScript' if k == 'js' else 'CSS'} {n}" for k, n in specs]

for (kind, n), name in zip(specs, names):
    tpl = open(os.path.join(HERE, TEMPLATE[kind]), encoding="utf-8").read()
    head = tpl[:tpl.index("</style>") + len("</style>")] + "\n\n"
    body_start = tpl.index("</head>")
    body = re.sub(r'<div class="square" id="square-\d{3}"[^\n]*</div>\n', "", tpl[body_start:])
    square_tpl = re.search(r'<div class="square" id="square-001"[^\n]*</div>', tpl).group(0)
    res_tpl = re.search(r'\n(<(?:script defer src|link rel="stylesheet" href)="[^"]*square-001\.[a-z]+[^"]*">(?:</script>)?)', tpl).group(1)

    # Files: exact kit content with the number swapped, in a folder used only by this page.
    folder = os.path.join(HERE, name)
    if os.path.exists(folder):
        raise SystemExit(f"{name}/ already exists; use a new run label so the files are new to Google")
    os.makedirs(folder)
    src = open(SRC[kind], encoding="utf-8").read()
    for i in range(1, n + 1):
        with open(os.path.join(folder, f"square-{i:03d}.{kind}"), "w", encoding="utf-8") as f:
            f.write(src.replace("001", f"{i:03d}"))

    res_line = re.sub(r'"[^"]*square-001\.([a-z]+)[^"]*"', lambda m: f'"{name}/square-001.{m.group(1)}"', res_tpl)
    resources = "\n".join(res_line.replace("square-001", f"square-{i:03d}") for i in range(1, n + 1))
    squares = "\n".join(square_tpl.replace("001", f"{i:03d}") for i in range(1, n + 1))

    current = ' aria-current="page"'
    nav = " ".join(f'<a href="{nm}.html"{current if nm == name else ""}>{lb}</a>' for nm, lb in zip(names, labels))
    body = re.sub(r'<nav aria-label="Experiments">.*?</nav>', f'<nav aria-label="Experiments">{nav}</nav>', body, flags=re.S)
    body = body.replace("<p>300 independent", f"<p>{n} independent")
    body = body.replace("<small>Squares</small><strong>300</strong>", f"<small>Squares</small><strong>{n}</strong>")
    body = body.replace('aria-label="300 independent squares">\n', f'aria-label="{n} independent squares">\n{squares}\n')
    body = re.sub(r"Run: [A-Za-z0-9_-]+", f"Run: {name}", body)
    head = head.replace("Google rendering experiment – ", f"Google rendering experiment ({n} files) – ")

    beacon = f"""
  function report(stage) {{
    var bits = tiles.map(function(tile) {{ return isLoaded(tile) ? 1 : 0; }});
    var hex = '';
    for (var i = 0; i < bits.length; i += 4) {{
      hex += ((bits[i] << 3) | ((bits[i + 1] || 0) << 2) | ((bits[i + 2] || 0) << 1) | (bits[i + 3] || 0)).toString(16);
    }}
    var green = bits.reduce(function(a, b) {{ return a + b; }}, 0);
    try {{ fetch('/google-render-test/beacon/{name}/' + stage + '/' + green + '/' + hex + '/', {{ cache: 'no-store' }}).catch(function() {{}}); }} catch (e) {{}}
  }}
  window.addEventListener('load', function() {{ report('load'); setTimeout(function() {{ report('late'); }}, 5000); }});
"""
    is_loaded = ("function isLoaded(tile) { return tile.dataset.state === 'loaded'; }" if kind == "js" else
                 "function isLoaded(tile) { return getComputedStyle(tile).getPropertyValue('--resource-loaded').trim() === '1'; }")
    body = body.replace("  var tiles = Array.from(document.querySelectorAll('.square'));\n",
                        "  var tiles = Array.from(document.querySelectorAll('.square'));\n  " + is_loaded + "\n" + beacon, 1)
    body = body.replace("// Measurement only: this inline script never loads resources or changes squares.",
                        "// Measurement only: this inline script never loads test files or changes squares.\n"
                        "// After window load (and 5s later) it reports which squares are green to /google-render-test/beacon/.")

    with open(os.path.join(HERE, name + ".html"), "w", encoding="utf-8") as f:
        f.write(head + resources + "\n" + body)
    print(f"{name}.html  {n} {kind.upper()} files in {name}/")
