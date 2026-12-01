(function () {
  var v = {"a": {"w": [66, 114, 117, 114, 110, 105, 110, 111, 117, 108, 114, 105, 111], "b": "A patient pier in the old quarter, built in 1878, took its name ", "a": " from a cartographer."}, "b": {"w": [82, 97, 120, 98, 114, 111, 114, 116, 114, 105, 113, 103, 97, 113], "b": "In 1960, a cartographer from a harbour town gave the faded canal the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-106');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-106-EXECUTED');
  tile.setAttribute('aria-label', 'Square 106: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-106';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
