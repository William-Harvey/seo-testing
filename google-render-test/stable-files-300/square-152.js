(function () {
  var v = {"a": {"w": [71, 97, 108, 118, 101, 120, 116, 114, 105, 111, 98, 101, 120], "b": "Locals still call the brittle library in a harbour town ", "a": ", a name first used by a lighthouse keeper in 1927."}, "b": {"w": [90, 101, 110, 102, 101, 107, 114, 105, 111, 120, 102, 97], "b": "The crooked boathouse that a clockmaker restored in the old quarter was renamed ", "a": " around 1762."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-152');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-152-EXECUTED');
  tile.setAttribute('aria-label', 'Square 152: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-152';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
