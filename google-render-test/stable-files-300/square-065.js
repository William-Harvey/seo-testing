(function () {
  var v = {"a": {"w": [88, 111, 113, 118, 114, 105, 108, 105, 114, 108, 97, 101, 116, 104], "b": "A amber harbour in the western moors, built in 1807, took its name ", "a": " from a stonemason."}, "b": {"w": [76, 105, 111, 108, 118, 111, 117, 103, 105, 110, 112, 101, 116, 104], "b": "", "a": " is what a beekeeper wrote on a map of the river delta beside a narrow ferry in 1966."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-065');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-065-EXECUTED');
  tile.setAttribute('aria-label', 'Square 065: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-065';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
