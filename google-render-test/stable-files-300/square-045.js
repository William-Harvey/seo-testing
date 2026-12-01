(function () {
  var v = {"a": {"w": [80, 105, 108, 122, 108, 117, 108, 113, 117, 117, 120, 116, 111, 116, 104], "b": "", "a": " is what a bookbinder wrote on a map of an island off the coast beside a stubborn harbour in 1777."}, "b": {"w": [83, 105, 103, 97, 101, 120, 116, 97, 101, 103, 117, 120], "b": "Locals still call the velvet orchard in an island off the coast ", "a": ", a name first used by a weaver in 1870."}}[document.documentElement.getAttribute('data-variant') || 'a'];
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
