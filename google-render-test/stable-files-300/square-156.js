(function () {
  var v = {"a": {"w": [75, 105, 108, 100, 101, 114, 114, 117, 103, 97, 108], "b": "In 1855, a bookbinder from a market town gave the crooked greenhouse the name ", "a": "."}, "b": {"w": [75, 114, 97, 114, 97, 114, 113, 117, 97, 101, 120, 116, 97, 101], "b": "In 1859, a weaver from the river delta gave the narrow canal the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-156');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-156-EXECUTED');
  tile.setAttribute('aria-label', 'Square 156: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-156';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
