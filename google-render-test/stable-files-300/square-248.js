(function () {
  var v = {"a": {"w": [80, 108, 97, 108, 118, 105, 110, 112, 105, 115, 101], "b": "According to a beekeeper, the dusty library in a mining town has been known as ", "a": " since 1739."}, "b": {"w": [82, 101, 114, 98, 114, 117, 120, 114, 105, 111, 113, 117, 105, 108], "b": "A restless greenhouse in a harbour town, built in 1714, took its name ", "a": " from a stonemason."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-248');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-248-EXECUTED');
  tile.setAttribute('aria-label', 'Square 248: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-248';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
