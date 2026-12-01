(function () {
  var v = {"a": {"w": [90, 117, 110, 115, 111, 117, 116, 104, 107, 114, 105, 111, 118, 105, 114], "b": "According to a ferry pilot, the quiet quarry in a mining town has been known as ", "a": " since 1852."}, "b": {"w": [84, 114, 105, 111, 108, 114, 111, 120, 100, 114, 111, 120, 101, 116, 104], "b": "In 1881, a clockmaker from a harbour town gave the sunken violin the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-203');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-203-EXECUTED');
  tile.setAttribute('aria-label', 'Square 203: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-203';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
