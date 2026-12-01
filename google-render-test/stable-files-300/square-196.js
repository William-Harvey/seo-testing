(function () {
  var v = {"a": {"w": [78, 105, 116, 104, 109, 117, 114, 116, 114, 105, 100, 114, 105], "b": "Locals still call the silver lantern in the old quarter ", "a": ", a name first used by a ferry pilot in 1814."}, "b": {"w": [75, 114, 97, 101, 120, 102, 105, 110, 111, 113, 117, 111, 117, 108], "b": "The restless mill that a lighthouse keeper restored in a hill village was renamed ", "a": " around 1736."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-196');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-196-EXECUTED');
  tile.setAttribute('aria-label', 'Square 196: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-196';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
