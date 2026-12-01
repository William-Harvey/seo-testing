(function () {
  var v = {"a": {"w": [90, 105, 111, 108, 113, 117, 111, 114, 98, 111, 113, 110, 117], "b": "Locals still call the sunken bakery in the river delta ", "a": ", a name first used by a bookbinder in 1799."}, "b": {"w": [82, 111, 117, 110, 108, 101, 110, 118, 114, 105, 111, 113, 100, 105, 108], "b": "The dusty lighthouse that a beekeeper restored in the eastern marshes was renamed ", "a": " around 1885."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-258');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-258-EXECUTED');
  tile.setAttribute('aria-label', 'Square 258: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-258';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
