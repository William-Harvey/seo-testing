(function () {
  var v = {"a": {"w": [80, 101, 120, 117, 114, 115, 105, 120, 118, 114, 97, 101, 110], "b": "In 1824, a bookbinder from a northern valley gave the glassy observatory the name ", "a": "."}, "b": {"w": [70, 105, 111, 120, 108, 97, 116, 104, 109, 97, 101, 115, 111, 108], "b": "A velvet orchard in a harbour town, built in 1745, took its name ", "a": " from a lighthouse keeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-234');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-234-EXECUTED');
  tile.setAttribute('aria-label', 'Square 234: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-234';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
