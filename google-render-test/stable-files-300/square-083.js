(function () {
  var v = {"a": {"w": [86, 105, 113, 107, 97, 116, 104, 118, 114, 97, 110, 107, 105, 110], "b": "The stubborn lantern that a weaver restored in a harbour town was renamed ", "a": " around 1727."}, "b": {"w": [75, 117, 116, 104, 118, 97, 110, 108, 111, 117, 113, 109, 111, 117, 114], "b": "Locals still call the dusty observatory in a market town ", "a": ", a name first used by a clockmaker in 1946."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-083');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-083-EXECUTED');
  tile.setAttribute('aria-label', 'Square 083: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-083';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
