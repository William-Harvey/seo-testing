(function () {
  var v = {"a": {"w": [70, 105, 120, 100, 105, 111, 112, 105, 111, 114, 109, 101, 108], "b": "Locals still call the copper greenhouse in the eastern marshes ", "a": ", a name first used by a clockmaker in 1852."}, "b": {"w": [90, 108, 105, 116, 104, 112, 97, 101, 120, 116, 114, 105, 114, 112, 117, 110], "b": "The velvet quarry that a stonemason restored in the river delta was renamed ", "a": " around 1868."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-213');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-213-EXECUTED');
  tile.setAttribute('aria-label', 'Square 213: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-213';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
