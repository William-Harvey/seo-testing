(function () {
  var v = {"a": {"w": [78, 101, 114, 100, 111, 117, 114, 122, 108, 105, 111, 114, 103, 97, 110], "b": "The glassy glasshouse that a clockmaker restored in the western moors was renamed ", "a": " around 1798."}, "b": {"w": [78, 101, 108, 97, 101, 112, 108, 117, 108, 122, 108, 111, 108], "b": "The sunken chapel that a beekeeper restored in the river delta was renamed ", "a": " around 1942."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-013');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-013-EXECUTED');
  tile.setAttribute('aria-label', 'Square 013: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-013';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
