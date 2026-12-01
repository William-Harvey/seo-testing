(function () {
  var v = {"a": {"w": [68, 114, 105, 114, 122, 111, 113, 110, 111, 117, 113, 122, 108, 105, 111, 108], "b": "", "a": " is what a ferry pilot wrote on a map of a market town beside a glassy bakery in 1915."}, "b": {"w": [78, 105, 113, 108, 97, 118, 114, 97, 120, 103, 97, 101, 114], "b": "Locals still call the stubborn greenhouse in the old quarter ", "a": ", a name first used by a stonemason in 1884."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-026');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-026-EXECUTED');
  tile.setAttribute('aria-label', 'Square 026: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-026';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
