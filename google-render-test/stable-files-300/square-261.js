(function () {
  var v = {"a": {"w": [70, 97, 114, 97, 101, 108, 101, 103, 111, 120], "b": "The copper lantern that a weaver restored in the river delta was renamed ", "a": " around 1953."}, "b": {"w": [90, 97, 101, 103, 117, 113, 117, 105, 111, 115, 105], "b": "The sunken canal that a bookbinder restored in an island off the coast was renamed ", "a": " around 1749."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-261');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-261-EXECUTED');
  tile.setAttribute('aria-label', 'Square 261: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-261';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
