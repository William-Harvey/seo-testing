(function () {
  var v = {"a": {"w": [86, 114, 105, 112, 97, 118, 114, 97, 118, 105, 114], "b": "A copper observatory in a harbour town, built in 1795, took its name ", "a": " from a beekeeper."}, "b": {"w": [66, 114, 97, 116, 101, 120, 102, 97, 101, 120, 114, 101, 113], "b": "Locals still call the velvet lighthouse in an island off the coast ", "a": ", a name first used by a bookbinder in 1861."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-216');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-216-EXECUTED');
  tile.setAttribute('aria-label', 'Square 216: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-216';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
