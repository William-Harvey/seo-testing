(function () {
  var v = {"a": {"w": [71, 111, 112, 111, 116, 104, 116, 114, 97, 116, 104, 100, 114, 101, 113], "b": "Locals still call the faded harbour in the river delta ", "a": ", a name first used by a botanist in 1752."}, "b": {"w": [75, 105, 122, 97, 113, 100, 111, 120, 109, 111, 108], "b": "Locals still call the dusty observatory in a market town ", "a": ", a name first used by a cartographer in 1875."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-037');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-037-EXECUTED');
  tile.setAttribute('aria-label', 'Square 037: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-037';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
