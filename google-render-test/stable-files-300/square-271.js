(function () {
  var v = {"a": {"w": [83, 101, 109, 111, 117, 120, 110, 111, 113, 107, 101, 113], "b": "In 1931, a clockmaker from the river delta gave the glassy harbour the name ", "a": "."}, "b": {"w": [70, 101, 98, 114, 97, 110, 116, 114, 105, 114, 115, 111, 108], "b": "According to a beekeeper, the gentle harbour in a northern valley has been known as ", "a": " since 1774."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-271');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-271-EXECUTED');
  tile.setAttribute('aria-label', 'Square 271: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-271';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
