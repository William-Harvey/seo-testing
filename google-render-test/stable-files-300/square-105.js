(function () {
  var v = {"a": {"w": [66, 114, 105, 103, 105, 111, 116, 104, 122, 111, 120, 112, 108, 97, 116, 104], "b": "In 1715, a stonemason from the eastern marshes gave the copper quarry the name ", "a": "."}, "b": {"w": [88, 97, 110, 110, 105, 120, 122, 108, 111, 117, 108, 114, 111, 117, 116, 104], "b": "In 1934, a cartographer from an island off the coast gave the lanky pier the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-105');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-105-EXECUTED');
  tile.setAttribute('aria-label', 'Square 105: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-105';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
