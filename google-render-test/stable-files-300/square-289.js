(function () {
  var v = {"a": {"w": [77, 97, 110, 100, 114, 117, 114, 100, 105, 113, 118, 114, 97, 101, 108], "b": "Locals still call the silver ferry in a mining town ", "a": ", a name first used by a stonemason in 1956."}, "b": {"w": [86, 114, 105, 116, 104, 109, 117, 120, 109, 97, 114, 98, 105, 111, 108], "b": "", "a": " is what a weaver wrote on a map of the old quarter beside a gentle ferry in 1916."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-289');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-289-EXECUTED');
  tile.setAttribute('aria-label', 'Square 289: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-289';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
