(function () {
  var v = {"a": {"w": [84, 111, 117, 120, 118, 97, 101, 102, 97, 101, 114, 118, 105], "b": "", "a": " is what an astronomer wrote on a map of a harbour town beside a hollow workshop in 1894."}, "b": {"w": [75, 114, 111, 100, 111, 117, 107, 114, 101, 114, 110, 97, 101, 113], "b": "In 1795, a beekeeper from a mining town gave the woollen library the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-056');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-056-EXECUTED');
  tile.setAttribute('aria-label', 'Square 056: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-056';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
