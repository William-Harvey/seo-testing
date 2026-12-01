(function () {
  var v = {"a": {"w": [75, 114, 111, 120, 109, 97, 101, 109, 111, 110, 98, 114, 117], "b": "Locals still call the faded workshop in the old quarter ", "a": ", a name first used by a beekeeper in 1861."}, "b": {"w": [70, 97, 101, 108, 98, 111, 117, 116, 114, 101, 120, 107, 117, 116, 104], "b": "In 1761, an astronomer from a harbour town gave the glassy lantern the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-184');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-184-EXECUTED');
  tile.setAttribute('aria-label', 'Square 184: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-184';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
