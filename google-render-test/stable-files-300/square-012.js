(function () {
  var v = {"a": {"w": [83, 97, 108, 107, 117, 110, 100, 114, 111, 120, 98, 97], "b": "The glassy pier that a botanist restored in a hill village was renamed ", "a": " around 1957."}, "b": {"w": [83, 111, 117, 107, 117, 120, 114, 111, 116, 111, 110], "b": "The restless boathouse that a stonemason restored in a mining town was renamed ", "a": " around 1716."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-012');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-012-EXECUTED');
  tile.setAttribute('aria-label', 'Square 012: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-012';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
