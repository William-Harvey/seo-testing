(function () {
  var v = {"a": {"w": [84, 97, 114, 122, 108, 117, 116, 114, 111, 120, 115, 97, 101, 114], "b": "The narrow canal that a beekeeper restored in an island off the coast was renamed ", "a": " around 1932."}, "b": {"w": [75, 97, 101, 116, 104, 98, 97, 101, 116, 111, 117, 114, 107, 114, 105, 108], "b": "", "a": " is what a cartographer wrote on a map of a market town beside a velvet pier in 1828."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-004');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-004-EXECUTED');
  tile.setAttribute('aria-label', 'Square 004: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-004';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
