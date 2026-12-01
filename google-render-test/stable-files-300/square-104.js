(function () {
  var v = {"a": {"w": [88, 105, 111, 113, 102, 111, 117, 120, 120, 105, 107, 111, 117, 114], "b": "The lanky glasshouse that a ferry pilot restored in a mining town was renamed ", "a": " around 1754."}, "b": {"w": [70, 111, 122, 108, 111, 117, 98, 114, 111, 117, 112, 108, 101, 110], "b": "", "a": " is what a clockmaker wrote on a map of an island off the coast beside a copper observatory in 1832."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-104');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-104-EXECUTED');
  tile.setAttribute('aria-label', 'Square 104: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-104';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
