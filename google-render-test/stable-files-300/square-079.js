(function () {
  var v = {"a": {"w": [71, 105, 111, 98, 114, 111, 117, 110, 120, 117, 113, 102, 117, 113], "b": "According to a beekeeper, the gentle orchard in a mining town has been known as ", "a": " since 1762."}, "b": {"w": [84, 97, 101, 103, 97, 114, 111, 117, 120, 107, 97, 101, 116, 104], "b": "According to a botanist, the sunken violin in a mining town has been known as ", "a": " since 1757."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-079');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-079-EXECUTED');
  tile.setAttribute('aria-label', 'Square 079: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-079';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
