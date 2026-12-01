(function () {
  var v = {"a": {"w": [86, 105, 114, 102, 101, 108, 112, 108, 111, 117, 116, 104, 115, 111, 120], "b": "A gentle observatory in a hill village, built in 1812, took its name ", "a": " from a beekeeper."}, "b": {"w": [71, 97, 113, 117, 97, 101, 114, 107, 114, 101, 113, 107, 111, 116, 104], "b": "", "a": " is what a clockmaker wrote on a map of a market town beside a velvet lantern in 1731."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-006');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-006-EXECUTED');
  tile.setAttribute('aria-label', 'Square 006: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-006';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
