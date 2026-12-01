(function () {
  var v = {"a": {"w": [80, 105, 116, 104, 120, 111, 117, 120, 114, 97, 114, 116, 105, 113], "b": "According to a beekeeper, the restless pier in a northern valley has been known as ", "a": " since 1941."}, "b": {"w": [76, 97, 101, 110, 116, 114, 101, 100, 97, 101, 108, 111, 113], "b": "The lanky chapel that a botanist restored in a mining town was renamed ", "a": " around 1748."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-272');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-272-EXECUTED');
  tile.setAttribute('aria-label', 'Square 272: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-272';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
