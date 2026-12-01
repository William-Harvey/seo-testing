(function () {
  var v = {"a": {"w": [76, 105, 111, 102, 111, 117, 116, 104, 114, 117, 114, 100, 114, 97, 101, 108], "b": "In 1836, an astronomer from the old quarter gave the stubborn observatory the name ", "a": "."}, "b": {"w": [78, 97, 101, 100, 114, 117, 116, 104, 112, 108, 105, 116, 104, 114, 111, 113], "b": "In 1791, a bookbinder from the old quarter gave the gentle library the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-001');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-001-EXECUTED');
  tile.setAttribute('aria-label', 'Square 001: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-001';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
