(function () {
  var v = {"a": {"w": [66, 111, 108, 98, 117, 107, 111, 100, 105, 116, 104], "b": "A glassy glasshouse in a market town, built in 1856, took its name ", "a": " from a lighthouse keeper."}, "b": {"w": [83, 97, 110, 97, 100, 114, 111, 120, 115, 111, 108], "b": "In 1860, an astronomer from the river delta gave the faded printing press the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-005');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-005-EXECUTED');
  tile.setAttribute('aria-label', 'Square 005: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-005';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
