(function () {
  var v = {"a": {"w": [82, 97, 113, 98, 101, 113, 116, 97, 110, 97, 110], "b": "According to a bookbinder, the narrow workshop in an island off the coast has been known as ", "a": " since 1844."}, "b": {"w": [70, 97, 101, 120, 122, 108, 111, 117, 108, 109, 105, 111, 114, 112, 105], "b": "In 1852, an astronomer from the western moors gave the faded quarry the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-075');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-075-EXECUTED');
  tile.setAttribute('aria-label', 'Square 075: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-075';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
