(function () {
  var v = {"a": {"w": [86, 111, 117, 100, 114, 117, 113, 109, 101, 109, 101, 110], "b": "The gentle harbour that a bookbinder restored in the western moors was renamed ", "a": " around 1798."}, "b": {"w": [66, 114, 105, 111, 113, 122, 108, 97, 108, 97, 116, 104, 98, 114, 105, 108], "b": "The gentle boathouse that a cartographer restored in an island off the coast was renamed ", "a": " around 1952."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-007');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-007-EXECUTED');
  tile.setAttribute('aria-label', 'Square 007: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-007';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
