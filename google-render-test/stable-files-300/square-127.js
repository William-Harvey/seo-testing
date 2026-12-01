(function () {
  var v = {"a": {"w": [81, 117, 111, 117, 112, 97, 112, 108, 117, 116, 104, 122, 97], "b": "Locals still call the narrow greenhouse in an island off the coast ", "a": ", a name first used by a ferry pilot in 1774."}, "b": {"w": [86, 117, 120, 114, 111, 113, 107, 114, 111, 117, 113, 113, 117, 97, 116, 104], "b": "According to a beekeeper, the silver canal in a market town has been known as ", "a": " since 1916."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-127');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-127-EXECUTED');
  tile.setAttribute('aria-label', 'Square 127: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-127';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
