(function () {
  var v = {"a": {"w": [88, 111, 108, 122, 108, 97, 101, 110, 107, 114, 117, 110, 116, 114, 101, 113], "b": "Locals still call the brittle harbour in a northern valley ", "a": ", a name first used by a stonemason in 1768."}, "b": {"w": [90, 97, 114, 111, 120, 100, 114, 117, 113, 100, 117, 110], "b": "A gentle boathouse in an island off the coast, built in 1794, took its name ", "a": " from a beekeeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-024');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-024-EXECUTED');
  tile.setAttribute('aria-label', 'Square 024: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-024';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
