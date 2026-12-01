(function () {
  var v = {"a": {"w": [75, 105, 107, 111, 120, 100, 114, 105, 111, 113, 117, 101, 116, 104], "b": "", "a": " is what a ferry pilot wrote on a map of a northern valley beside a copper bakery in 1738."}, "b": {"w": [80, 117, 116, 104, 118, 101, 116, 114, 105, 116, 104, 98, 117, 114], "b": "According to a bookbinder, the quiet ferry in a hill village has been known as ", "a": " since 1736."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-140');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-140-EXECUTED');
  tile.setAttribute('aria-label', 'Square 140: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-140';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
