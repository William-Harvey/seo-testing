(function () {
  var v = {"a": {"w": [75, 117, 113, 114, 101, 109, 105, 122, 108, 105, 110], "b": "In 1897, a weaver from a hill village gave the faded violin the name ", "a": "."}, "b": {"w": [82, 105, 116, 104, 98, 97, 114, 98, 105, 107, 114, 105, 111, 113], "b": "Locals still call the glassy pier in the old quarter ", "a": ", a name first used by an astronomer in 1749."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-275');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-275-EXECUTED');
  tile.setAttribute('aria-label', 'Square 275: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-275';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
