(function () {
  var v = {"a": {"w": [81, 117, 105, 111, 100, 111, 118, 114, 97, 101, 113, 98, 105, 111, 116, 104], "b": "A stubborn observatory in the western moors, built in 1772, took its name ", "a": " from a lighthouse keeper."}, "b": {"w": [68, 111, 117, 120, 112, 117, 110, 122, 97, 101, 110, 100, 111, 120], "b": "A dusty greenhouse in a market town, built in 1823, took its name ", "a": " from a botanist."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-044');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-044-EXECUTED');
  tile.setAttribute('aria-label', 'Square 044: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-044';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
