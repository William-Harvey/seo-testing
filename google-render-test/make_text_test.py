"""Search-index test: 300 scripts that each add a unique made-up word to the page.

Usage (from this folder):  python3 make_text_test.py run08 300 [page-name]
Creates text-<n>-<run>.html and text-<n>-<run>/square-NNN.js from the js-<n>-<run> layout (make_test.py), then:
- each script turns its square green AND appends a paragraph with its own made-up word;
- the word is built from character codes, so it never appears as plain text in any file. A search can only
  match it if Google ran the script and indexed the rendered page;
- three control words are written directly in the HTML, to show the page itself is indexed and searchable.
The square-to-word list is written to ../logs/google-render-test/<page>-words.csv (git-ignored, never published:
if the list were public, Google could match the words from the list instead of from the test page).
"""
import json, os, random, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
run, n = sys.argv[1], int(sys.argv[2])
base = f"js-{n:03d}-{run}"
name = sys.argv[3] if len(sys.argv) > 3 else f"text-{n:03d}-{run}"
folder = sys.argv[4] if len(sys.argv) > 4 else name
if os.path.exists(os.path.join(HERE, folder)):
    raise SystemExit(f"{folder}/ already exists")
subprocess.run([sys.executable, "-I", os.path.join(HERE, "make_test.py"), run, f"js:{n}"], check=True, cwd=HERE)

rng = random.Random(f"seo-research-{name}-{folder}")
ONSET = ["b", "d", "f", "g", "k", "l", "m", "n", "p", "r", "s", "t", "v", "z", "br", "dr", "kr", "pl", "tr", "vr", "zl", "qu", "x"]
VOWEL = ["a", "e", "i", "o", "u", "ae", "io", "ou"]
CODA = ["", "", "n", "r", "l", "x", "th", "q"]
def word():
    return "".join(rng.choice(ONSET) + rng.choice(VOWEL) + rng.choice(CODA) for _ in range(4))
words = []
while len(words) < n + 3:
    w = word()
    if 10 <= len(w) <= 16 and w not in words:
        words.append(w)
controls, words = words[:3], words[3:]
codes = lambda w: ",".join(str(ord(c)) for c in w)

os.rename(os.path.join(HERE, base), os.path.join(HERE, folder))
ADJ = ["amber", "quiet", "copper", "narrow", "restless", "silver", "crooked", "patient", "faded", "velvet", "hollow", "stubborn", "glassy", "rusty", "gentle", "brittle", "sunken", "lanky", "dusty", "woollen"]
NOUN = ["lighthouse", "orchard", "ferry", "workshop", "lantern", "harbour", "violin", "glasshouse", "canal", "quarry", "bakery", "observatory", "mill", "chapel", "greenhouse", "pier", "printing press", "clock tower", "boathouse", "library"]
PLACE = ["a northern valley", "the eastern marshes", "an island off the coast", "a market town", "the old quarter", "a hill village", "the river delta", "a mining town", "the western moors", "a harbour town"]
ROLE = ["a clockmaker", "a ferry pilot", "a beekeeper", "an astronomer", "a stonemason", "a botanist", "a cartographer", "a weaver", "a lighthouse keeper", "a bookbinder"]
TEMPLATES = [
    "Locals still call the {adj} {noun} in {place} {W}, a name first used by {role} in {year}.",
    "In {year}, {role} from {place} gave the {adj} {noun} the name {W}.",
    "{W} is what {role} wrote on a map of {place} beside a {adj} {noun} in {year}.",
    "The {adj} {noun} that {role} restored in {place} was renamed {W} around {year}.",
    "Few visitors to {place} know the {adj} {noun} is called {W}, after {role} who worked there in {year}.",
    "According to {role}, the {adj} {noun} in {place} has been known as {W} since {year}.",
    "A {adj} {noun} in {place}, built in {year}, took its name {W} from {role}.",
    "{role_cap} in {place} spent {year} rebuilding a {adj} {noun} now known as {W}.",
]
sentences = set()
def sentence(i, w):
    while True:
        t = rng.choice(TEMPLATES)
        role = rng.choice(ROLE)
        s_ = t.format(W=w.capitalize(), adj=rng.choice(ADJ), noun=rng.choice(NOUN), place=rng.choice(PLACE), role=role,
                      role_cap=role[0].upper() + role[1:], year=rng.randint(1712, 1968))
        if s_ not in sentences:
            sentences.add(s_); return s_
for i, w in enumerate(words, 1):
    text = sentence(i, w)
    before, after = text.split(w.capitalize())
    js = f"""(function () {{
  var word = String.fromCharCode({codes(w)});
  var before = {json.dumps(before)}, after = {json.dumps(after)};
  var tile = document.getElementById('square-{i:03d}');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-{i:03d}-EXECUTED');
  tile.setAttribute('aria-label', 'Square {i:03d}: file executed');
  tile.querySelector('.mark').textContent = '\\u2713';
  var p = document.createElement('p');
  p.id = 'word-{i:03d}';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
}})();
"""
    open(os.path.join(HERE, folder, f"square-{i:03d}.js"), "w", encoding="utf-8").write(js)

page = open(os.path.join(HERE, base + ".html"), encoding="utf-8").read()
os.remove(os.path.join(HERE, base + ".html"))
page = page.replace(base + "/", folder + "/").replace(base, name).replace(f"beacon/{folder}/", f"beacon/{name}/")
page = page.replace("<title>Google rendering experiment (", "<title>Google indexing experiment: words added by script (")
page = page.replace("<h1>JavaScript rendering experiment</h1>", "<h1>Search indexing experiment: words added by JavaScript</h1>")
page = re.sub(r"<p>\d+ independent JavaScript files\.[^<]*</p>",
              f"<p>{n} independent JavaScript files. Each file turns its own square green and adds one made-up word to the page below.</p>", page)
cw = ", ".join(c.capitalize() for c in controls)
section = (f'<section aria-labelledby="words-heading">\n<h2 id="words-heading">Words on this page</h2>\n'
           f'<p id="control-words">Control words, written directly in the HTML with no script: {cw}.</p>\n'
           f'<div id="script-words"></div>\n</section>\n')
page = page.replace('<p class="legend">', section + '<p class="legend">', 1)
open(os.path.join(HERE, name + ".html"), "w", encoding="utf-8").write(page)

logs = os.path.join(HERE, "..", "logs", "google-render-test")
with open(os.path.join(logs, f"{name}-words.csv"), "w", encoding="utf-8") as f:
    f.write("square,word,source\n")
    for c in controls: f.write(f"control,{c},html\n")
    for i, w in enumerate(words, 1): f.write(f"{i},{w},script\n")
with open(os.path.join(logs, f"{name}-sentences.txt"), "w", encoding="utf-8") as f:
    for i, w in enumerate(words, 1):
        f.write(f"{i}: {open(os.path.join(HERE, folder, f'square-{i:03d}.js'), encoding='utf-8').read().split('var before = ')[1].split(';')[0]} | {w}\n")
print(f"{name}.html  {n} scripts, each adding one word; 3 control words in the HTML; word list -> logs/google-render-test/{name}-words.csv")
