(function () {
  var v = {"a": {"w": [83, 105, 111, 116, 104, 107, 114, 101, 120, 97, 101, 114, 116, 111], "b": "", "a": " is what a bookbinder wrote on a map of a mining town beside a stubborn glasshouse in 1861."}, "b": {"w": [78, 111, 117, 113, 107, 111, 110, 110, 111, 118, 97, 101, 108], "b": "Locals still call the copper workshop in the old quarter ", "a": ", a name first used by a lighthouse keeper in 1745."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-032');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-032-EXECUTED');
  tile.setAttribute('aria-label', 'Square 032: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-032';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
