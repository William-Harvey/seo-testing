(function () {
  var v = {"a": {"w": [66, 111, 120, 107, 117, 114, 120, 97, 114, 116, 111, 113], "b": "The patient canal that a ferry pilot restored in the river delta was renamed ", "a": " around 1853."}, "b": {"w": [88, 101, 120, 101, 114, 118, 114, 97, 101, 116, 104, 122, 108, 111, 110], "b": "Locals still call the lanky harbour in a market town ", "a": ", a name first used by a beekeeper in 1740."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-253');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-253-EXECUTED');
  tile.setAttribute('aria-label', 'Square 253: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-253';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
