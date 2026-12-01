(function () {
  var v = {"a": {"w": [68, 97, 115, 111, 117, 110, 107, 105, 111, 118, 114, 105, 116, 104], "b": "According to a ferry pilot, the crooked harbour in a hill village has been known as ", "a": " since 1724."}, "b": {"w": [80, 108, 97, 101, 110, 98, 114, 101, 122, 111, 117, 122, 101, 113], "b": "The hollow lighthouse that a stonemason restored in an island off the coast was renamed ", "a": " around 1941."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-099');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-099-EXECUTED');
  tile.setAttribute('aria-label', 'Square 099: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-099';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
