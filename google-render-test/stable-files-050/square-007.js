(function () {
  var v = {"a": {"w": [81, 117, 105, 111, 114, 120, 97, 110, 115, 105, 111, 110, 103, 97, 101], "b": "According to a clockmaker, the dusty library in a northern valley has been known as ", "a": " since 1787."}, "b": {"w": [75, 114, 101, 114, 115, 97, 114, 118, 111, 117, 108, 98, 97, 108], "b": "In 1808, a lighthouse keeper from an island off the coast gave the hollow violin the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-007');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-007-EXECUTED');
  tile.setAttribute('aria-label', 'Square 007: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-007';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
