(function () {
  var v = {"a": {"w": [84, 114, 101, 113, 100, 117, 120, 112, 108, 105, 113, 118, 97, 101], "b": "A lanky clock tower in the old quarter, built in 1953, took its name ", "a": " from a weaver."}, "b": {"w": [66, 114, 97, 101, 110, 100, 117, 109, 97, 101, 116, 104, 98, 101, 108], "b": "According to a bookbinder, the restless lantern in a northern valley has been known as ", "a": " since 1908."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-291');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-291-EXECUTED');
  tile.setAttribute('aria-label', 'Square 291: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-291';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
