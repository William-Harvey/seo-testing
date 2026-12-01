(function () {
  var v = {"a": {"w": [68, 105, 111, 108, 116, 114, 117, 110, 98, 111, 117, 107, 114, 101, 108], "b": "In 1953, a bookbinder from the river delta gave the stubborn boathouse the name ", "a": "."}, "b": {"w": [75, 114, 111, 117, 120, 109, 97, 110, 116, 105, 108, 98, 97, 101, 113], "b": "The hollow ferry that an astronomer restored in a mining town was renamed ", "a": " around 1794."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-082');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-082-EXECUTED');
  tile.setAttribute('aria-label', 'Square 082: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-082';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
