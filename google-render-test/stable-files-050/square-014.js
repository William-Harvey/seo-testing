(function () {
  var v = {"a": {"w": [86, 117, 108, 122, 117, 120, 102, 97, 101, 120, 116, 117, 120], "b": "Locals still call the patient pier in the western moors ", "a": ", a name first used by a beekeeper in 1941."}, "b": {"w": [80, 108, 101, 114, 98, 97, 98, 105, 112, 111], "b": "Locals still call the stubborn orchard in the western moors ", "a": ", a name first used by a botanist in 1930."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-014');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-014-EXECUTED');
  tile.setAttribute('aria-label', 'Square 014: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-014';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
