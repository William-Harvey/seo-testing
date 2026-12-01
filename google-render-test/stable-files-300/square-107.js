(function () {
  var v = {"a": {"w": [77, 117, 113, 103, 105, 120, 120, 105, 111, 100, 114, 111, 110], "b": "In 1777, a clockmaker from the river delta gave the gentle bakery the name ", "a": "."}, "b": {"w": [84, 117, 110, 110, 111, 113, 120, 105, 116, 104, 112, 108, 105, 113], "b": "The dusty lighthouse that an astronomer restored in a harbour town was renamed ", "a": " around 1712."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-107');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-107-EXECUTED');
  tile.setAttribute('aria-label', 'Square 107: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-107';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
