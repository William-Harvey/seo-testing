(function () {
  var v = {"a": {"w": [86, 114, 101, 98, 114, 97, 110, 116, 97, 101, 120, 118, 114, 97], "b": "", "a": " is what a clockmaker wrote on a map of a mining town beside a lanky boathouse in 1895."}, "b": {"w": [70, 105, 114, 118, 114, 111, 117, 114, 100, 114, 97, 101, 113, 109, 111, 110], "b": "Locals still call the silver library in the river delta ", "a": ", a name first used by a stonemason in 1870."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-039');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-039-EXECUTED');
  tile.setAttribute('aria-label', 'Square 039: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-039';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
