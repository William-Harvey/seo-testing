(function () {
  var v = {"a": {"w": [80, 101, 116, 104, 116, 117, 100, 105, 113, 120, 105], "b": "A patient boathouse in a market town, built in 1890, took its name ", "a": " from a clockmaker."}, "b": {"w": [84, 111, 100, 101, 108, 115, 97, 120, 118, 114, 97, 101, 113], "b": "A restless canal in a northern valley, built in 1879, took its name ", "a": " from a clockmaker."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-009');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-009-EXECUTED');
  tile.setAttribute('aria-label', 'Square 009: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-009';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
