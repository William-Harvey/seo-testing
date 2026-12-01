(function () {
  var v = {"a": {"w": [88, 97, 101, 120, 118, 114, 105, 111, 108, 108, 105, 115, 117, 114], "b": "Locals still call the hollow violin in an island off the coast ", "a": ", a name first used by a ferry pilot in 1784."}, "b": {"w": [90, 111, 117, 114, 110, 101, 110, 98, 101, 120, 122, 111, 117], "b": "Locals still call the brittle glasshouse in the eastern marshes ", "a": ", a name first used by a stonemason in 1719."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-166');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-166-EXECUTED');
  tile.setAttribute('aria-label', 'Square 166: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-166';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
