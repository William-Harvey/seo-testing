(function () {
  var v = {"a": {"w": [78, 111, 113, 122, 108, 101, 120, 107, 111, 118, 97, 101, 108], "b": "The lanky lighthouse that an astronomer restored in a market town was renamed ", "a": " around 1862."}, "b": {"w": [86, 114, 111, 120, 118, 105, 111, 120, 97, 101, 113, 112, 105, 111, 116, 104], "b": "In 1713, a lighthouse keeper from the river delta gave the stubborn greenhouse the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-041');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-041-EXECUTED');
  tile.setAttribute('aria-label', 'Square 041: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-041';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
