(function () {
  var v = {"a": {"w": [75, 97, 101, 110, 112, 108, 105, 110, 116, 105, 107, 114, 111, 113], "b": "", "a": " is what a weaver wrote on a map of the river delta beside a hollow printing press in 1712."}, "b": {"w": [75, 114, 97, 108, 102, 111, 117, 116, 114, 111, 117, 107, 97], "b": "Locals still call the gentle orchard in the eastern marshes ", "a": ", a name first used by a lighthouse keeper in 1963."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-197');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-197-EXECUTED');
  tile.setAttribute('aria-label', 'Square 197: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-197';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
