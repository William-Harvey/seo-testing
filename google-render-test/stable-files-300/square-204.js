(function () {
  var v = {"a": {"w": [82, 117, 120, 112, 108, 97, 110, 98, 114, 105, 110, 114, 105, 111, 114], "b": "According to a bookbinder, the stubborn harbour in the western moors has been known as ", "a": " since 1860."}, "b": {"w": [90, 108, 105, 113, 118, 114, 97, 101, 107, 114, 97, 107, 105], "b": "According to a bookbinder, the lanky workshop in a market town has been known as ", "a": " since 1858."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-204');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-204-EXECUTED');
  tile.setAttribute('aria-label', 'Square 204: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-204';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
