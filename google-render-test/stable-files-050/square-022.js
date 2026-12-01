(function () {
  var v = {"a": {"w": [80, 108, 111, 117, 114, 116, 117, 116, 104, 116, 105, 122, 108, 111, 120], "b": "A velvet lantern in the old quarter, built in 1817, took its name ", "a": " from a stonemason."}, "b": {"w": [88, 97, 114, 107, 105, 111, 116, 104, 103, 111, 117, 120, 100, 114, 111, 117], "b": "", "a": " is what a beekeeper wrote on a map of the western moors beside a silver library in 1860."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-022');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-022-EXECUTED');
  tile.setAttribute('aria-label', 'Square 022: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-022';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
