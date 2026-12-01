(function () {
  var v = {"a": {"w": [80, 108, 117, 113, 100, 114, 97, 109, 97, 101, 108, 115, 111, 117], "b": "A velvet violin in a northern valley, built in 1757, took its name ", "a": " from a beekeeper."}, "b": {"w": [84, 105, 111, 116, 104, 107, 111, 113, 115, 111, 117, 113, 122, 105, 108], "b": "A lanky lantern in the river delta, built in 1812, took its name ", "a": " from a lighthouse keeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-181');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-181-EXECUTED');
  tile.setAttribute('aria-label', 'Square 181: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-181';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
