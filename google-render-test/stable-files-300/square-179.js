(function () {
  var v = {"a": {"w": [80, 117, 120, 108, 97, 116, 104, 116, 114, 117, 114, 107, 114, 111], "b": "According to a botanist, the quiet bakery in a mining town has been known as ", "a": " since 1778."}, "b": {"w": [90, 105, 111, 114, 108, 97, 120, 100, 114, 101, 110, 100, 114, 117, 113], "b": "In 1747, a clockmaker from an island off the coast gave the amber observatory the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-179');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-179-EXECUTED');
  tile.setAttribute('aria-label', 'Square 179: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-179';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
