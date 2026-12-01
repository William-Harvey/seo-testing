(function () {
  var v = {"a": {"w": [80, 117, 116, 97, 110, 116, 105, 110, 103, 111, 114], "b": "Locals still call the woollen ferry in an island off the coast ", "a": ", a name first used by a clockmaker in 1770."}, "b": {"w": [75, 114, 97, 101, 108, 102, 117, 108, 109, 105, 113, 118, 97, 101, 108], "b": "Locals still call the stubborn canal in the western moors ", "a": ", a name first used by a beekeeper in 1751."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-149');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-149-EXECUTED');
  tile.setAttribute('aria-label', 'Square 149: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-149';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
