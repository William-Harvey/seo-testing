(function () {
  var v = {"a": {"w": [82, 101, 113, 98, 105, 111, 116, 101, 110, 113, 117, 105], "b": "Locals still call the woollen violin in a harbour town ", "a": ", a name first used by a clockmaker in 1951."}, "b": {"w": [86, 114, 111, 120, 116, 111, 116, 104, 118, 114, 101, 114, 116, 114, 105, 120], "b": "According to a bookbinder, the patient ferry in a market town has been known as ", "a": " since 1878."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-001');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-001-EXECUTED');
  tile.setAttribute('aria-label', 'Square 001: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-001';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
