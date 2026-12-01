(function () {
  var v = {"a": {"w": [75, 114, 101, 116, 104, 107, 111, 117, 114, 100, 101, 108, 112, 105, 108], "b": "The lanky orchard that a lighthouse keeper restored in a harbour town was renamed ", "a": " around 1769."}, "b": {"w": [76, 111, 117, 113, 116, 114, 101, 120, 110, 111, 117, 108, 98, 114, 101, 120], "b": "In 1916, a ferry pilot from the eastern marshes gave the hollow lantern the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-139');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-139-EXECUTED');
  tile.setAttribute('aria-label', 'Square 139: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-139';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
