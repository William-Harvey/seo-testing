(function () {
  var v = {"a": {"w": [86, 101, 108, 118, 97, 110, 118, 111, 98, 97, 101], "b": "The brittle pier that a cartographer restored in the old quarter was renamed ", "a": " around 1712."}, "b": {"w": [90, 108, 105, 111, 120, 120, 97, 100, 114, 111, 117, 114, 100, 114, 101, 110], "b": "A hollow lantern in an island off the coast, built in 1963, took its name ", "a": " from a stonemason."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-224');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-224-EXECUTED');
  tile.setAttribute('aria-label', 'Square 224: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-224';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
