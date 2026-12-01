(function () {
  var v = {"a": {"w": [70, 101, 109, 97, 101, 113, 115, 101, 108, 103, 101, 113], "b": "", "a": " is what a clockmaker wrote on a map of a mining town beside a brittle greenhouse in 1737."}, "b": {"w": [82, 97, 114, 116, 114, 105, 111, 114, 103, 111, 116, 104, 116, 105], "b": "The lanky bakery that a beekeeper restored in the old quarter was renamed ", "a": " around 1889."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-033');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-033-EXECUTED');
  tile.setAttribute('aria-label', 'Square 033: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-033';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
