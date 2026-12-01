(function () {
  var v = {"a": {"w": [66, 114, 101, 113, 116, 114, 105, 110, 108, 105, 111, 113, 122, 108, 111, 108], "b": "In 1930, a bookbinder from a harbour town gave the copper observatory the name ", "a": "."}, "b": {"w": [84, 105, 111, 116, 104, 115, 117, 120, 122, 108, 117, 114, 118, 97, 101, 110], "b": "Locals still call the restless quarry in the western moors ", "a": ", a name first used by a bookbinder in 1786."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-212');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-212-EXECUTED');
  tile.setAttribute('aria-label', 'Square 212: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-212';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
