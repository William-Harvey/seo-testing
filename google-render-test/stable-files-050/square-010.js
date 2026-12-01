(function () {
  var v = {"a": {"w": [80, 108, 111, 120, 120, 105, 114, 103, 97, 101, 113, 107, 105, 111, 113], "b": "Locals still call the copper chapel in a market town ", "a": ", a name first used by a cartographer in 1822."}, "b": {"w": [77, 105, 111, 114, 98, 114, 101, 116, 111, 117, 118, 105, 111, 114], "b": "In 1837, a bookbinder from the western moors gave the restless greenhouse the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-010');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-010-EXECUTED');
  tile.setAttribute('aria-label', 'Square 010: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-010';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
