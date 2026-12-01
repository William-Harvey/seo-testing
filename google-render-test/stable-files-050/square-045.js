(function () {
  var v = {"a": {"w": [86, 111, 117, 116, 114, 117, 115, 117, 114, 103, 117, 116, 104], "b": "In 1844, a stonemason from a northern valley gave the patient glasshouse the name ", "a": "."}, "b": {"w": [75, 114, 105, 111, 113, 118, 111, 113, 117, 111, 117, 110, 116, 105, 111, 113], "b": "In 1945, a beekeeper from a market town gave the patient boathouse the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-045');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-045-EXECUTED');
  tile.setAttribute('aria-label', 'Square 045: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-045';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
