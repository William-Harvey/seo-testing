(function () {
  var v = {"a": {"w": [80, 111, 110, 120, 97, 101, 120, 114, 101, 116, 104, 118, 117, 120], "b": "In 1728, a beekeeper from the old quarter gave the hollow workshop the name ", "a": "."}, "b": {"w": [90, 117, 108, 120, 97, 108, 118, 114, 117, 114, 105, 114], "b": "", "a": " is what a stonemason wrote on a map of a northern valley beside a silver lantern in 1827."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-120');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-120-EXECUTED');
  tile.setAttribute('aria-label', 'Square 120: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-120';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
