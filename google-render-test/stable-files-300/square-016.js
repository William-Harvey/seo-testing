(function () {
  var v = {"a": {"w": [75, 117, 109, 117, 113, 116, 101, 108, 116, 117], "b": "In 1762, an astronomer from the river delta gave the glassy lantern the name ", "a": "."}, "b": {"w": [88, 97, 114, 112, 97, 101, 110, 118, 114, 105, 111, 110, 118, 97, 101, 120], "b": "A gentle pier in a northern valley, built in 1941, took its name ", "a": " from a stonemason."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-016');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-016-EXECUTED');
  tile.setAttribute('aria-label', 'Square 016: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-016';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
