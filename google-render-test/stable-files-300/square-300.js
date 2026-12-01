(function () {
  var v = {"a": {"w": [77, 105, 111, 114, 113, 117, 101, 114, 114, 101, 100, 105, 111, 120], "b": "According to a beekeeper, the faded pier in the river delta has been known as ", "a": " since 1713."}, "b": {"w": [90, 101, 116, 104, 108, 105, 111, 114, 112, 108, 111, 117, 112, 101], "b": "According to a ferry pilot, the stubborn ferry in a mining town has been known as ", "a": " since 1797."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-300');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-300-EXECUTED');
  tile.setAttribute('aria-label', 'Square 300: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-300';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
