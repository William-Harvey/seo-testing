(function () {
  var v = {"a": {"w": [75, 114, 101, 115, 111, 117, 108, 114, 111, 120, 122, 105, 111, 116, 104], "b": "Locals still call the dusty library in the eastern marshes ", "a": ", a name first used by a lighthouse keeper in 1773."}, "b": {"w": [68, 97, 120, 112, 108, 111, 120, 116, 101, 118, 114, 101, 114], "b": "The quiet harbour that a stonemason restored in the river delta was renamed ", "a": " around 1846."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-023');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-023-EXECUTED');
  tile.setAttribute('aria-label', 'Square 023: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-023';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
