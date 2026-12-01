(function () {
  var v = {"a": {"w": [86, 114, 117, 110, 112, 105, 111, 100, 111, 117, 113, 112, 111, 114], "b": "", "a": " is what a clockmaker wrote on a map of the river delta beside a rusty observatory in 1930."}, "b": {"w": [78, 101, 108, 113, 117, 117, 116, 104, 103, 97, 101, 120, 118, 114, 101, 114], "b": "In 1856, a cartographer from a harbour town gave the stubborn ferry the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-154');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-154-EXECUTED');
  tile.setAttribute('aria-label', 'Square 154: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-154';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
