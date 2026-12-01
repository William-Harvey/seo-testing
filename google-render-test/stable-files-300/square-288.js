(function () {
  var v = {"a": {"w": [71, 105, 111, 100, 114, 105, 114, 113, 117, 117, 108, 110, 117, 108], "b": "Locals still call the rusty lighthouse in a northern valley ", "a": ", a name first used by a bookbinder in 1766."}, "b": {"w": [68, 105, 113, 116, 114, 101, 103, 105, 110, 107, 114, 105, 111, 114], "b": "Locals still call the glassy harbour in the river delta ", "a": ", a name first used by a beekeeper in 1824."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-288');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-288-EXECUTED');
  tile.setAttribute('aria-label', 'Square 288: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-288';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
