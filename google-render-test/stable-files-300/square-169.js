(function () {
  var v = {"a": {"w": [76, 105, 111, 116, 104, 116, 111, 117, 120, 107, 114, 105, 111, 110, 115, 111], "b": "Locals still call the sunken harbour in a hill village ", "a": ", a name first used by a bookbinder in 1956."}, "b": {"w": [75, 114, 111, 110, 116, 114, 111, 108, 109, 101, 120, 107, 97, 101, 114], "b": "The woollen violin that a lighthouse keeper restored in a harbour town was renamed ", "a": " around 1790."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-169');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-169-EXECUTED');
  tile.setAttribute('aria-label', 'Square 169: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-169';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
