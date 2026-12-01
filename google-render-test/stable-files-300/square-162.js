(function () {
  var v = {"a": {"w": [84, 114, 101, 113, 117, 105, 110, 107, 114, 97, 113, 108, 97, 113], "b": "The patient library that a beekeeper restored in a mining town was renamed ", "a": " around 1966."}, "b": {"w": [75, 101, 120, 114, 111, 110, 100, 114, 105, 111, 116, 104, 118, 105, 111, 113], "b": "In 1857, a cartographer from the old quarter gave the copper lighthouse the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-162');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-162-EXECUTED');
  tile.setAttribute('aria-label', 'Square 162: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-162';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
