"""Stable-URL cache test: two pages share the same script files at fixed URLs.

Usage (from this folder):  python3 make_stable_test.py 300   (and 50)
Creates:
  stable-files-<n>/square-NNN.js   n shared scripts at stable URLs (served with long-lived cache headers)
  stable-<n>-a.html                page A (request indexing first: cold fetch of the files)
  stable-<n>-b.html                page B (request indexing days later: files already fetched for A)
Each script holds two made-up words, one per page, built from character codes, and writes the one that
matches the page's <html data-variant>. So A and B load identical file URLs and code but render different
text, which keeps them from being treated as duplicates and lets site: searches tell them apart.
The word key goes to ../logs/google-render-test/stable-<n>-words.csv (git-ignored, never published).
"""
import json, os, random, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
n = int(sys.argv[1])
folder = f"stable-files-{n:03d}"
if os.path.exists(os.path.join(HERE, folder)):
    raise SystemExit(f"{folder}/ already exists")
run = f"run{20 + (n % 70):02d}"
subprocess.run([sys.executable, "-I", os.path.join(HERE, "make_test.py"), run, f"js:{n}"], check=True, cwd=HERE,
               stdout=subprocess.DEVNULL)
base = f"js-{n:03d}-{run}"
tpl = open(os.path.join(HERE, base + ".html"), encoding="utf-8").read()
os.remove(os.path.join(HERE, base + ".html"))
shutil.rmtree(os.path.join(HERE, base))

rng = random.Random(f"seo-research-stable-{n}")
ONSET = ["b", "d", "f", "g", "k", "l", "m", "n", "p", "r", "s", "t", "v", "z", "br", "dr", "kr", "pl", "tr", "vr", "zl", "qu", "x"]
VOWEL = ["a", "e", "i", "o", "u", "ae", "io", "ou"]
CODA = ["", "", "n", "r", "l", "x", "th", "q"]
used = set()
def word():
    while True:
        w = "".join(rng.choice(ONSET) + rng.choice(VOWEL) + rng.choice(CODA) for _ in range(4))
        if 10 <= len(w) <= 16 and w not in used:
            used.add(w); return w.capitalize()
ADJ = ["amber", "quiet", "copper", "narrow", "restless", "silver", "crooked", "patient", "faded", "velvet", "hollow", "stubborn", "glassy", "rusty", "gentle", "brittle", "sunken", "lanky", "dusty", "woollen"]
NOUN = ["lighthouse", "orchard", "ferry", "workshop", "lantern", "harbour", "violin", "glasshouse", "canal", "quarry", "bakery", "observatory", "mill", "chapel", "greenhouse", "pier", "printing press", "clock tower", "boathouse", "library"]
PLACE = ["a northern valley", "the eastern marshes", "an island off the coast", "a market town", "the old quarter", "a hill village", "the river delta", "a mining town", "the western moors", "a harbour town"]
ROLE = ["a clockmaker", "a ferry pilot", "a beekeeper", "an astronomer", "a stonemason", "a botanist", "a cartographer", "a weaver", "a lighthouse keeper", "a bookbinder"]
TEMPLATES = [
    "Locals still call the {adj} {noun} in {place} {W}, a name first used by {role} in {year}.",
    "In {year}, {role} from {place} gave the {adj} {noun} the name {W}.",
    "{W} is what {role} wrote on a map of {place} beside a {adj} {noun} in {year}.",
    "The {adj} {noun} that {role} restored in {place} was renamed {W} around {year}.",
    "According to {role}, the {adj} {noun} in {place} has been known as {W} since {year}.",
    "A {adj} {noun} in {place}, built in {year}, took its name {W} from {role}.",
]
seen_sentences = set()
def sentence(w):
    while True:
        s = rng.choice(TEMPLATES).format(W=w, adj=rng.choice(ADJ), noun=rng.choice(NOUN), place=rng.choice(PLACE),
                                         role=rng.choice(ROLE), year=rng.randint(1712, 1968))
        if s not in seen_sentences:
            seen_sentences.add(s); return s.split(w)
codes = lambda w: [ord(c) for c in w]

rows = []
os.makedirs(os.path.join(HERE, folder))
controls = {"a": [word() for _ in range(3)], "b": [word() for _ in range(3)]}
for i in range(1, n + 1):
    variants = {}
    for v in ("a", "b"):
        w = word(); before, after = sentence(w)
        variants[v] = {"w": codes(w), "b": before, "a": after}
        rows.append((v, i, w))
    js = f"""(function () {{
  var v = {json.dumps(variants)}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-{i:03d}');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-{i:03d}-EXECUTED');
  tile.setAttribute('aria-label', 'Square {i:03d}: file executed');
  tile.querySelector('.mark').textContent = '\\u2713';
  var p = document.createElement('p');
  p.id = 'word-{i:03d}';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
}})();
"""
    open(os.path.join(HERE, folder, f"square-{i:03d}.js"), "w", encoding="utf-8").write(js)

for v in ("a", "b"):
    name = f"stable-{n:03d}-{v}"
    page = tpl.replace(f"beacon/{base}/", f"beacon/{name}/").replace(base + "/", folder + "/").replace(base, name)
    page = page.replace('<html lang="en-GB"', f'<html lang="en-GB" data-variant="{v}"', 1)
    page = page.replace("<title>Google rendering experiment (", f"<title>Shared-file experiment {v.upper()}: words added by script (")
    page = page.replace("<h1>JavaScript rendering experiment</h1>", f"<h1>Shared-file experiment, page {v.upper()}</h1>")
    page = re.sub(r"<p>\d+ independent JavaScript files\.[^<]*</p>",
                  f"<p>{n} JavaScript files at fixed URLs, shared by two pages. Each file turns its own square green and adds one made-up word, different on each page.</p>", page)
    cw = ", ".join(controls[v])
    section = (f'<section aria-labelledby="words-heading">\n<h2 id="words-heading">Words on this page</h2>\n'
               f'<p id="control-words">Control words, written directly in the HTML with no script: {cw}.</p>\n'
               f'<div id="script-words"></div>\n</section>\n')
    page = page.replace('<p class="legend">', section + '<p class="legend">', 1)
    page = page.replace("</title>", f"</title>\n  <link rel=\"canonical\" href=\"https://www.seoresearch.uk/google-render-test/{name}.html\">", 1)
    open(os.path.join(HERE, name + ".html"), "w", encoding="utf-8").write(page)
    for c in controls[v]: rows.append((v, "control", c))

logs = os.path.join(HERE, "..", "logs", "google-render-test")
with open(os.path.join(logs, f"stable-{n:03d}-words.csv"), "w", encoding="utf-8") as f:
    f.write("page,square,word\n")
    for v, i, w in rows: f.write(f"{v},{i},{w}\n")
print(f"stable-{n:03d}-a.html and stable-{n:03d}-b.html share {folder}/ ({n} scripts); words -> logs/google-render-test/stable-{n:03d}-words.csv")
