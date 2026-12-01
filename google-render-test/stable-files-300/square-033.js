(function () {
  var v = {"a": {"w": [75, 114, 105, 111, 110, 112, 105, 120, 109, 101, 114, 114, 105, 111, 116, 104], "b": "According to a botanist, the copper workshop in the eastern marshes has been known as ", "a": " since 1877."}, "b": {"w": [76, 97, 110, 122, 108, 97, 101, 110, 98, 114, 105, 111, 114, 100, 114, 117], "b": "In 1763, a cartographer from an island off the coast gave the quiet quarry the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-033');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-033-EXECUTED');
  tile.setAttribute('aria-label', 'Square 033: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-033';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
