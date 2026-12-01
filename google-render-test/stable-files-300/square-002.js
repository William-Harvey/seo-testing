(function () {
  var v = {"a": {"w": [80, 97, 110, 98, 101, 112, 97, 101, 114, 102, 111, 110], "b": "", "a": " is what a bookbinder wrote on a map of a mining town beside a crooked boathouse in 1861."}, "b": {"w": [66, 105, 111, 120, 117, 107, 101, 100, 114, 111, 117, 110], "b": "A quiet library in the river delta, built in 1847, took its name ", "a": " from a cartographer."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-002');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-002-EXECUTED');
  tile.setAttribute('aria-label', 'Square 002: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-002';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
