(function () {
  var v = {"a": {"w": [84, 111, 122, 97, 116, 104, 112, 105, 116, 104, 100, 114, 111, 117, 113], "b": "", "a": " is what a cartographer wrote on a map of the old quarter beside a quiet ferry in 1874."}, "b": {"w": [68, 114, 97, 120, 101, 116, 104, 107, 114, 101, 113, 100, 114, 97, 101, 108], "b": "The sunken chapel that a clockmaker restored in the western moors was renamed ", "a": " around 1787."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-220');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-220-EXECUTED');
  tile.setAttribute('aria-label', 'Square 220: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-220';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
