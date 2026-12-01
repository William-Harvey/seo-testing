(function () {
  var v = {"a": {"w": [68, 114, 97, 101, 100, 114, 111, 112, 97, 101, 114, 100, 114, 97, 101, 114], "b": "The stubborn glasshouse that a bookbinder restored in the old quarter was renamed ", "a": " around 1789."}, "b": {"w": [77, 97, 98, 97, 115, 117, 114, 103, 117, 116, 104], "b": "A quiet bakery in a harbour town, built in 1950, took its name ", "a": " from a stonemason."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-285');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-285-EXECUTED');
  tile.setAttribute('aria-label', 'Square 285: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-285';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
