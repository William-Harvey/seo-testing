(function () {
  var v = {"a": {"w": [80, 108, 97, 108, 110, 101, 98, 114, 111, 117, 110, 116, 97, 116, 104], "b": "", "a": " is what a cartographer wrote on a map of the river delta beside a restless quarry in 1764."}, "b": {"w": [90, 108, 105, 111, 108, 120, 111, 110, 103, 111, 110, 105, 116, 104], "b": "Locals still call the quiet observatory in the western moors ", "a": ", a name first used by a clockmaker in 1882."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-273');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-273-EXECUTED');
  tile.setAttribute('aria-label', 'Square 273: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-273';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
