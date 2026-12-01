(function () {
  var v = {"a": {"w": [90, 117, 100, 114, 97, 113, 110, 105, 111, 110, 112, 97, 101, 116, 104], "b": "", "a": " is what a bookbinder wrote on a map of a market town beside a narrow bakery in 1787."}, "b": {"w": [82, 117, 114, 115, 117, 114, 113, 117, 97, 101, 120, 116, 114, 101, 116, 104], "b": "A quiet lighthouse in a market town, built in 1754, took its name ", "a": " from a clockmaker."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-129');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-129-EXECUTED');
  tile.setAttribute('aria-label', 'Square 129: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-129';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
