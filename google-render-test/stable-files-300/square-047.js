(function () {
  var v = {"a": {"w": [90, 97, 114, 107, 111, 100, 114, 101, 113, 107, 114, 97, 101, 114], "b": "The brittle greenhouse that a stonemason restored in a northern valley was renamed ", "a": " around 1786."}, "b": {"w": [81, 117, 117, 114, 112, 108, 97, 120, 108, 101, 120, 110, 97, 101], "b": "In 1771, a bookbinder from a mining town gave the crooked canal the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-047');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-047-EXECUTED');
  tile.setAttribute('aria-label', 'Square 047: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-047';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
