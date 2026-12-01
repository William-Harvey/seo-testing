(function () {
  var v = {"a": {"w": [81, 117, 105, 114, 98, 105, 108, 98, 97, 120, 110, 97, 120], "b": "Locals still call the crooked orchard in a northern valley ", "a": ", a name first used by a clockmaker in 1728."}, "b": {"w": [76, 97, 101, 120, 113, 117, 111, 102, 97, 101, 118, 97, 101, 108], "b": "The dusty violin that a ferry pilot restored in a harbour town was renamed ", "a": " around 1857."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-279');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-279-EXECUTED');
  tile.setAttribute('aria-label', 'Square 279: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-279';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
