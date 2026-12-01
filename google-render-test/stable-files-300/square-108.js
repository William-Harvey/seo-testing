(function () {
  var v = {"a": {"w": [88, 105, 111, 108, 105, 120, 112, 111, 116, 104, 98, 105, 111, 110], "b": "According to a bookbinder, the sunken bakery in a northern valley has been known as ", "a": " since 1796."}, "b": {"w": [86, 114, 111, 117, 113, 107, 114, 117, 116, 104, 118, 114, 105, 110, 114, 117], "b": "Locals still call the patient orchard in the western moors ", "a": ", a name first used by a beekeeper in 1852."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-108');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-108-EXECUTED');
  tile.setAttribute('aria-label', 'Square 108: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-108';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
