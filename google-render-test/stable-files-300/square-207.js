(function () {
  var v = {"a": {"w": [86, 114, 111, 113, 115, 111, 108, 109, 101, 110, 120, 111, 117], "b": "Locals still call the gentle library in the old quarter ", "a": ", a name first used by a cartographer in 1872."}, "b": {"w": [78, 111, 116, 104, 102, 97, 101, 120, 113, 117, 101, 114, 113, 117, 117, 113], "b": "Locals still call the rusty violin in a market town ", "a": ", a name first used by an astronomer in 1849."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-207');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-207-EXECUTED');
  tile.setAttribute('aria-label', 'Square 207: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-207';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
