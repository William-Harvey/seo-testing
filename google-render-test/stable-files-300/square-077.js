(function () {
  var v = {"a": {"w": [66, 114, 97, 114, 122, 97, 110, 107, 114, 105, 111, 120, 114, 111, 116, 104], "b": "Locals still call the copper glasshouse in a hill village ", "a": ", a name first used by a bookbinder in 1841."}, "b": {"w": [68, 117, 108, 113, 117, 117, 108, 102, 111, 117, 108, 116, 114, 117, 120], "b": "Locals still call the quiet harbour in a northern valley ", "a": ", a name first used by a bookbinder in 1846."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-077');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-077-EXECUTED');
  tile.setAttribute('aria-label', 'Square 077: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-077';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
