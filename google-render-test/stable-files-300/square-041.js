(function () {
  var v = {"a": {"w": [80, 101, 120, 116, 114, 111, 117, 103, 105, 111, 120, 109, 105, 111, 116, 104], "b": "", "a": " is what an astronomer wrote on a map of the eastern marshes beside a rusty greenhouse in 1933."}, "b": {"w": [80, 108, 101, 118, 105, 108, 115, 97, 101, 110, 118, 97, 101], "b": "A silver lantern in the river delta, built in 1838, took its name ", "a": " from a stonemason."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-041');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-041-EXECUTED');
  tile.setAttribute('aria-label', 'Square 041: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-041';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
