(function () {
  var v = {"a": {"w": [71, 111, 117, 108, 103, 97, 116, 104, 118, 114, 117, 108, 107, 105, 116, 104], "b": "The faded canal that an astronomer restored in the western moors was renamed ", "a": " around 1732."}, "b": {"w": [86, 114, 97, 110, 100, 105, 111, 108, 107, 97, 113, 116, 114, 105, 111, 120], "b": "In 1926, an astronomer from the western moors gave the faded chapel the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-235');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-235-EXECUTED');
  tile.setAttribute('aria-label', 'Square 235: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-235';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
