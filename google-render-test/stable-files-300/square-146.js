(function () {
  var v = {"a": {"w": [66, 111, 116, 104, 112, 108, 97, 101, 112, 108, 97, 101, 114, 111, 117, 120], "b": "According to a weaver, the brittle observatory in a northern valley has been known as ", "a": " since 1736."}, "b": {"w": [75, 114, 105, 111, 113, 110, 101, 116, 104, 113, 117, 101, 100, 101, 113], "b": "According to a bookbinder, the lanky mill in the river delta has been known as ", "a": " since 1839."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-146');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-146-EXECUTED');
  tile.setAttribute('aria-label', 'Square 146: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-146';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
