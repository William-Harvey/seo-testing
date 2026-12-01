(function () {
  var v = {"a": {"w": [75, 114, 105, 111, 120, 122, 108, 97, 120, 103, 111, 122, 108, 101, 110], "b": "The silver ferry that a botanist restored in a hill village was renamed ", "a": " around 1724."}, "b": {"w": [75, 97, 101, 113, 117, 111, 118, 101, 98, 97, 113], "b": "A quiet canal in the river delta, built in 1920, took its name ", "a": " from a stonemason."}}[document.documentElement.getAttribute('data-variant') || 'a'];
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
