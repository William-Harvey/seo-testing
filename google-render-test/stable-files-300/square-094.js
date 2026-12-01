(function () {
  var v = {"a": {"w": [78, 111, 117, 102, 101, 108, 122, 105, 111, 110, 122, 111], "b": "The gentle mill that a lighthouse keeper restored in a mining town was renamed ", "a": " around 1915."}, "b": {"w": [68, 114, 105, 111, 120, 98, 114, 97, 101, 114, 105, 120, 122, 111, 110], "b": "The quiet ferry that a lighthouse keeper restored in an island off the coast was renamed ", "a": " around 1918."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-094');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-094-EXECUTED');
  tile.setAttribute('aria-label', 'Square 094: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-094';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
