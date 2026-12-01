(function () {
  var v = {"a": {"w": [77, 97, 101, 116, 104, 118, 105, 108, 109, 117, 120, 102, 105, 111, 114], "b": "", "a": " is what a clockmaker wrote on a map of the eastern marshes beside a rusty ferry in 1924."}, "b": {"w": [84, 111, 108, 98, 114, 101, 110, 118, 111, 117, 113, 110, 97, 101, 108], "b": "", "a": " is what a weaver wrote on a map of the river delta beside a patient canal in 1925."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-016');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-016-EXECUTED');
  tile.setAttribute('aria-label', 'Square 016: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-016';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
