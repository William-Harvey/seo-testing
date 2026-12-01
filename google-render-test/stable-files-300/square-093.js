(function () {
  var v = {"a": {"w": [68, 114, 105, 114, 98, 97, 114, 115, 117, 108, 122, 108, 105, 111], "b": "Locals still call the velvet orchard in a harbour town ", "a": ", a name first used by a cartographer in 1917."}, "b": {"w": [88, 101, 114, 122, 105, 111, 122, 108, 97, 109, 105, 111, 116, 104], "b": "", "a": " is what a clockmaker wrote on a map of a market town beside a patient canal in 1733."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-093');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-093-EXECUTED');
  tile.setAttribute('aria-label', 'Square 093: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-093';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
