(function () {
  var v = {"a": {"w": [80, 111, 120, 116, 114, 97, 110, 122, 108, 97, 101, 110, 115, 97, 101, 110], "b": "The woollen canal that a ferry pilot restored in an island off the coast was renamed ", "a": " around 1724."}, "b": {"w": [68, 97, 114, 100, 97, 110, 113, 117, 105, 111, 113, 116, 97, 101, 108], "b": "According to a cartographer, the rusty canal in the old quarter has been known as ", "a": " since 1728."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-187');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-187-EXECUTED');
  tile.setAttribute('aria-label', 'Square 187: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-187';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
