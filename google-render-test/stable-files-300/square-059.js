(function () {
  var v = {"a": {"w": [78, 111, 117, 116, 104, 103, 97, 110, 113, 117, 111, 100, 114, 117], "b": "The gentle pier that an astronomer restored in a northern valley was renamed ", "a": " around 1853."}, "b": {"w": [84, 111, 117, 108, 108, 111, 107, 111, 116, 104, 116, 114, 111], "b": "The silver chapel that a clockmaker restored in the river delta was renamed ", "a": " around 1829."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-059');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-059-EXECUTED');
  tile.setAttribute('aria-label', 'Square 059: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-059';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
