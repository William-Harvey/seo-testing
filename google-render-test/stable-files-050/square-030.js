(function () {
  var v = {"a": {"w": [66, 111, 117, 110, 116, 114, 117, 107, 105, 113, 102, 97, 101, 110], "b": "In 1847, a beekeeper from the river delta gave the copper greenhouse the name ", "a": "."}, "b": {"w": [80, 108, 101, 113, 114, 105, 111, 110, 122, 108, 101, 118, 97, 101, 113], "b": "", "a": " is what a stonemason wrote on a map of a market town beside a restless pier in 1832."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-030');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-030-EXECUTED');
  tile.setAttribute('aria-label', 'Square 030: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-030';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
