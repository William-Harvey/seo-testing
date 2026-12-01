(function () {
  var v = {"a": {"w": [70, 111, 110, 122, 111, 117, 113, 116, 105, 114, 97, 108], "b": "In 1786, a cartographer from the river delta gave the hollow printing press the name ", "a": "."}, "b": {"w": [83, 105, 108, 107, 114, 111, 117, 98, 114, 117, 113, 118, 105, 110], "b": "The dusty boathouse that an astronomer restored in a harbour town was renamed ", "a": " around 1751."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-098');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-098-EXECUTED');
  tile.setAttribute('aria-label', 'Square 098: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-098';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
