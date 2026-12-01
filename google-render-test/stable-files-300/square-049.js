(function () {
  var v = {"a": {"w": [76, 101, 114, 100, 111, 117, 116, 104, 118, 114, 97, 116, 104, 120, 111, 114], "b": "According to a bookbinder, the gentle harbour in the old quarter has been known as ", "a": " since 1781."}, "b": {"w": [86, 111, 108, 113, 117, 105, 111, 110, 114, 111, 113, 103, 105, 108], "b": "", "a": " is what an astronomer wrote on a map of the old quarter beside a rusty lantern in 1737."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-049');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-049-EXECUTED');
  tile.setAttribute('aria-label', 'Square 049: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-049';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
