(function () {
  var v = {"a": {"w": [84, 97, 101, 113, 113, 117, 117, 115, 105, 120, 116, 114, 111, 117, 114], "b": "", "a": " is what an astronomer wrote on a map of the western moors beside a velvet printing press in 1855."}, "b": {"w": [77, 105, 111, 108, 105, 103, 105, 116, 104, 116, 97, 101, 113], "b": "Locals still call the rusty clock tower in a mining town ", "a": ", a name first used by a lighthouse keeper in 1888."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-050');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-050-EXECUTED');
  tile.setAttribute('aria-label', 'Square 050: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-050';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
