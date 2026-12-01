(function () {
  var v = {"a": {"w": [81, 117, 111, 117, 114, 115, 97, 101, 108, 113, 117, 97, 108, 109, 117, 108], "b": "Locals still call the silver ferry in the western moors ", "a": ", a name first used by a beekeeper in 1781."}, "b": {"w": [71, 97, 101, 113, 116, 105, 111, 110, 112, 108, 97, 114, 118, 114, 111, 120], "b": "", "a": " is what a cartographer wrote on a map of the western moors beside a patient ferry in 1718."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-025');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-025-EXECUTED');
  tile.setAttribute('aria-label', 'Square 025: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-025';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
