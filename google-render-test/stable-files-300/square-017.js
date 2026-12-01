(function () {
  var v = {"a": {"w": [80, 108, 105, 108, 98, 105, 108, 108, 97, 108, 116, 117], "b": "The glassy mill that an astronomer restored in the old quarter was renamed ", "a": " around 1790."}, "b": {"w": [78, 97, 101, 107, 114, 101, 98, 114, 97, 122, 108, 105, 111, 110], "b": "The stubborn greenhouse that a stonemason restored in a harbour town was renamed ", "a": " around 1915."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-017');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-017-EXECUTED');
  tile.setAttribute('aria-label', 'Square 017: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-017';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
