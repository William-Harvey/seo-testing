(function () {
  var v = {"a": {"w": [75, 114, 105, 120, 100, 117, 112, 117, 114, 113, 117, 117], "b": "In 1893, a bookbinder from a mining town gave the narrow pier the name ", "a": "."}, "b": {"w": [86, 97, 120, 115, 101, 110, 108, 111, 117, 100, 111, 117], "b": "In 1713, a lighthouse keeper from the old quarter gave the sunken orchard the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-150');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-150-EXECUTED');
  tile.setAttribute('aria-label', 'Square 150: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-150';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
