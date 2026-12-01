(function () {
  var v = {"a": {"w": [71, 97, 101, 100, 114, 97, 101, 120, 98, 101, 113, 122, 105, 108], "b": "Locals still call the dusty printing press in a market town ", "a": ", a name first used by a bookbinder in 1784."}, "b": {"w": [80, 108, 101, 114, 108, 97, 118, 114, 97, 120, 100, 114, 97], "b": "Locals still call the narrow lantern in the old quarter ", "a": ", a name first used by an astronomer in 1877."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-024');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-024-EXECUTED');
  tile.setAttribute('aria-label', 'Square 024: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-024';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
