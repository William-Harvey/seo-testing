(function () {
  var v = {"a": {"w": [78, 105, 108, 112, 97, 101, 100, 114, 111, 117, 120, 107, 105, 111, 114], "b": "The crooked greenhouse that a bookbinder restored in a mining town was renamed ", "a": " around 1892."}, "b": {"w": [75, 97, 116, 104, 118, 97, 101, 120, 116, 97, 113, 112, 97], "b": "Locals still call the narrow orchard in a mining town ", "a": ", a name first used by a ferry pilot in 1732."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-091');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-091-EXECUTED');
  tile.setAttribute('aria-label', 'Square 091: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-091';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
