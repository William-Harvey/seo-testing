(function () {
  var v = {"a": {"w": [68, 114, 105, 108, 109, 97, 101, 98, 114, 105, 113, 118, 114, 111, 117, 113], "b": "A crooked mill in a hill village, built in 1782, took its name ", "a": " from a stonemason."}, "b": {"w": [84, 114, 117, 120, 112, 105, 111, 110, 115, 111, 117, 109, 105], "b": "", "a": " is what a stonemason wrote on a map of a market town beside a stubborn canal in 1747."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-268');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-268-EXECUTED');
  tile.setAttribute('aria-label', 'Square 268: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-268';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
