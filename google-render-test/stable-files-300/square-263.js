(function () {
  var v = {"a": {"w": [68, 114, 105, 102, 105, 114, 100, 114, 97, 101, 116, 104, 107, 117, 116, 104], "b": "Locals still call the patient orchard in a market town ", "a": ", a name first used by a weaver in 1901."}, "b": {"w": [70, 105, 110, 122, 111, 117, 107, 114, 97, 101, 114, 118, 114, 111, 117], "b": "In 1882, a cartographer from a market town gave the velvet glasshouse the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-263');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-263-EXECUTED');
  tile.setAttribute('aria-label', 'Square 263: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-263';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
