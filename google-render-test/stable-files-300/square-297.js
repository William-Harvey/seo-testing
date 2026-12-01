(function () {
  var v = {"a": {"w": [71, 97, 101, 110, 116, 111, 117, 120, 112, 108, 105, 114, 114, 105, 108], "b": "The sunken quarry that a clockmaker restored in the western moors was renamed ", "a": " around 1824."}, "b": {"w": [70, 111, 117, 115, 111, 117, 116, 114, 117, 113, 103, 97, 120], "b": "Locals still call the brittle greenhouse in the eastern marshes ", "a": ", a name first used by a cartographer in 1833."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-297');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-297-EXECUTED');
  tile.setAttribute('aria-label', 'Square 297: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-297';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
