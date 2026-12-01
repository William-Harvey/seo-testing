(function () {
  var v = {"a": {"w": [76, 117, 114, 122, 108, 101, 116, 104, 110, 117, 116, 104, 98, 114, 105], "b": "A lanky library in an island off the coast, built in 1840, took its name ", "a": " from a beekeeper."}, "b": {"w": [84, 114, 105, 110, 118, 105, 111, 114, 114, 117, 107, 114, 97, 110], "b": "A woollen library in the river delta, built in 1901, took its name ", "a": " from a stonemason."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-191');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-191-EXECUTED');
  tile.setAttribute('aria-label', 'Square 191: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-191';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
