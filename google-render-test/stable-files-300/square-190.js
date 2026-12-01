(function () {
  var v = {"a": {"w": [76, 111, 117, 116, 104, 100, 114, 111, 112, 111, 117, 120, 105, 111, 108], "b": "Locals still call the glassy library in the western moors ", "a": ", a name first used by a bookbinder in 1715."}, "b": {"w": [82, 117, 114, 107, 101, 120, 103, 97, 101, 114, 100, 97, 108], "b": "", "a": " is what an astronomer wrote on a map of a mining town beside a woollen harbour in 1943."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-190');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-190-EXECUTED');
  tile.setAttribute('aria-label', 'Square 190: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-190';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
