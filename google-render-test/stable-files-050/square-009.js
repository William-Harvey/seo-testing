(function () {
  var v = {"a": {"w": [75, 114, 97, 101, 120, 113, 117, 101, 98, 114, 97, 120, 98, 114, 101], "b": "The hollow clock tower that a clockmaker restored in the western moors was renamed ", "a": " around 1833."}, "b": {"w": [86, 114, 105, 116, 104, 116, 114, 117, 112, 97, 113, 116, 114, 111, 108], "b": "According to a bookbinder, the hollow canal in the western moors has been known as ", "a": " since 1940."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-009');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-009-EXECUTED');
  tile.setAttribute('aria-label', 'Square 009: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-009';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
