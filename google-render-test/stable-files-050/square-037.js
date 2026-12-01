(function () {
  var v = {"a": {"w": [81, 117, 101, 110, 97, 120, 115, 97, 120, 116, 101, 108], "b": "Locals still call the dusty orchard in a hill village ", "a": ", a name first used by a bookbinder in 1935."}, "b": {"w": [83, 105, 111, 108, 115, 105, 113, 109, 111, 113, 98, 114, 105, 120], "b": "The brittle workshop that an astronomer restored in the river delta was renamed ", "a": " around 1755."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-037');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-037-EXECUTED');
  tile.setAttribute('aria-label', 'Square 037: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-037';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
