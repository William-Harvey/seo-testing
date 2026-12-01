(function () {
  var v = {"a": {"w": [68, 97, 120, 112, 111, 117, 108, 118, 114, 105, 110, 98, 114, 97, 101, 110], "b": "According to a weaver, the crooked ferry in a northern valley has been known as ", "a": " since 1809."}, "b": {"w": [82, 111, 120, 105, 111, 108, 112, 97, 101, 116, 104, 109, 97, 113], "b": "According to a stonemason, the hollow bakery in a northern valley has been known as ", "a": " since 1811."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-087');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-087-EXECUTED');
  tile.setAttribute('aria-label', 'Square 087: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-087';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
