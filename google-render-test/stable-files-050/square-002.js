(function () {
  var v = {"a": {"w": [66, 114, 105, 113, 110, 101, 120, 107, 114, 105, 110, 112, 108, 111], "b": "According to a ferry pilot, the copper violin in the old quarter has been known as ", "a": " since 1796."}, "b": {"w": [80, 108, 117, 115, 105, 111, 116, 104, 107, 114, 101, 100, 117, 114], "b": "In 1797, an astronomer from a northern valley gave the lanky canal the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-002');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-002-EXECUTED');
  tile.setAttribute('aria-label', 'Square 002: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-002';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
