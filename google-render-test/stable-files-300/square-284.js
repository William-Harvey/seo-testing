(function () {
  var v = {"a": {"w": [84, 97, 114, 114, 105, 111, 120, 110, 101, 120, 109, 111, 120], "b": "A sunken quarry in the old quarter, built in 1950, took its name ", "a": " from a bookbinder."}, "b": {"w": [80, 111, 117, 109, 111, 116, 111, 117, 107, 97, 116, 104], "b": "The rusty pier that a ferry pilot restored in a harbour town was renamed ", "a": " around 1855."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-284');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-284-EXECUTED');
  tile.setAttribute('aria-label', 'Square 284: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-284';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
