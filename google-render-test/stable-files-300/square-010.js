(function () {
  var v = {"a": {"w": [90, 108, 111, 108, 110, 105, 111, 120, 100, 101, 113, 114, 101, 120], "b": "The velvet mill that an astronomer restored in a harbour town was renamed ", "a": " around 1740."}, "b": {"w": [86, 101, 114, 118, 114, 101, 120, 118, 117, 120, 118, 114, 97, 101], "b": "A copper observatory in the old quarter, built in 1908, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-010');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-010-EXECUTED');
  tile.setAttribute('aria-label', 'Square 010: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-010';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
