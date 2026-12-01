(function () {
  var v = {"a": {"w": [80, 101, 110, 122, 108, 105, 100, 105, 111, 120, 112, 111, 117, 108], "b": "In 1941, a cartographer from the old quarter gave the faded ferry the name ", "a": "."}, "b": {"w": [86, 105, 112, 97, 101, 114, 113, 117, 97, 120, 112, 108, 97, 101, 114], "b": "A lanky workshop in a northern valley, built in 1935, took its name ", "a": " from a beekeeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-097');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-097-EXECUTED');
  tile.setAttribute('aria-label', 'Square 097: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-097';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
