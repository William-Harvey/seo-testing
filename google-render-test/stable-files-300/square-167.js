(function () {
  var v = {"a": {"w": [70, 97, 101, 110, 100, 97, 101, 114, 109, 97, 101, 116, 104, 114, 97], "b": "The quiet pier that a ferry pilot restored in a northern valley was renamed ", "a": " around 1903."}, "b": {"w": [66, 111, 120, 112, 105, 116, 104, 100, 114, 101, 114, 112, 108, 101, 116, 104], "b": "The quiet orchard that an astronomer restored in the western moors was renamed ", "a": " around 1832."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-167');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-167-EXECUTED');
  tile.setAttribute('aria-label', 'Square 167: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-167';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
