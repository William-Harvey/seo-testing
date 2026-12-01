(function () {
  var v = {"a": {"w": [70, 111, 113, 100, 97, 101, 100, 114, 97, 120, 116, 114, 117, 113], "b": "Locals still call the crooked workshop in a harbour town ", "a": ", a name first used by a beekeeper in 1863."}, "b": {"w": [77, 97, 118, 114, 117, 116, 104, 110, 105, 120, 107, 111, 117, 110], "b": "In 1783, a lighthouse keeper from the old quarter gave the rusty pier the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-266');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-266-EXECUTED');
  tile.setAttribute('aria-label', 'Square 266: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-266';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
