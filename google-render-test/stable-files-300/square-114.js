(function () {
  var v = {"a": {"w": [80, 108, 97, 113, 100, 101, 114, 113, 117, 105, 110, 107, 114, 105], "b": "In 1728, a stonemason from the western moors gave the glassy greenhouse the name ", "a": "."}, "b": {"w": [88, 105, 111, 108, 110, 117, 110, 100, 105, 111, 118, 97, 101], "b": "The brittle bakery that a lighthouse keeper restored in the eastern marshes was renamed ", "a": " around 1968."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-114');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-114-EXECUTED');
  tile.setAttribute('aria-label', 'Square 114: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-114';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
