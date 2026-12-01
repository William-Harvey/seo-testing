(function () {
  var v = {"a": {"w": [83, 117, 110, 109, 117, 115, 117, 110, 109, 111, 117, 113], "b": "According to a clockmaker, the rusty workshop in a market town has been known as ", "a": " since 1961."}, "b": {"w": [71, 101, 100, 97, 101, 110, 112, 108, 111, 117, 100, 111, 117], "b": "The velvet ferry that a botanist restored in the river delta was renamed ", "a": " around 1781."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-057');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-057-EXECUTED');
  tile.setAttribute('aria-label', 'Square 057: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-057';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
