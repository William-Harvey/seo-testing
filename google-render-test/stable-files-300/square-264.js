(function () {
  var v = {"a": {"w": [84, 114, 111, 120, 122, 105, 111, 116, 104, 103, 111, 113, 122, 105, 114], "b": "A quiet observatory in the western moors, built in 1935, took its name ", "a": " from a stonemason."}, "b": {"w": [66, 111, 120, 116, 105, 116, 104, 103, 97, 114, 107, 111, 117, 113], "b": "A amber workshop in a mining town, built in 1792, took its name ", "a": " from a clockmaker."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-264');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-264-EXECUTED');
  tile.setAttribute('aria-label', 'Square 264: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-264';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
