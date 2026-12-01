(function () {
  var v = {"a": {"w": [84, 114, 101, 113, 107, 114, 111, 117, 120, 112, 108, 105, 111, 113, 110, 105], "b": "The copper bakery that a stonemason restored in a northern valley was renamed ", "a": " around 1955."}, "b": {"w": [82, 111, 117, 110, 120, 111, 108, 110, 111, 113, 118, 111, 116, 104], "b": "According to a beekeeper, the silver glasshouse in a hill village has been known as ", "a": " since 1953."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-217');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-217-EXECUTED');
  tile.setAttribute('aria-label', 'Square 217: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-217';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
