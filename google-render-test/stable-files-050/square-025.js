(function () {
  var v = {"a": {"w": [80, 97, 101, 108, 122, 108, 105, 98, 117, 116, 104, 103, 105, 113], "b": "The patient greenhouse that a clockmaker restored in the western moors was renamed ", "a": " around 1850."}, "b": {"w": [75, 117, 120, 112, 108, 101, 114, 98, 114, 97, 116, 104, 114, 97, 101], "b": "A woollen lighthouse in the eastern marshes, built in 1787, took its name ", "a": " from a beekeeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-025');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-025-EXECUTED');
  tile.setAttribute('aria-label', 'Square 025: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-025';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
