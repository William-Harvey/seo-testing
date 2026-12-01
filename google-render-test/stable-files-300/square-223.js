(function () {
  var v = {"a": {"w": [71, 117, 102, 111, 117, 116, 104, 116, 105, 111, 100, 114, 97, 101], "b": "A glassy glasshouse in a harbour town, built in 1745, took its name ", "a": " from a botanist."}, "b": {"w": [66, 101, 120, 113, 117, 101, 108, 109, 105, 111, 116, 104, 107, 101], "b": "Locals still call the gentle library in the eastern marshes ", "a": ", a name first used by a cartographer in 1880."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-223');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-223-EXECUTED');
  tile.setAttribute('aria-label', 'Square 223: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-223';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
