(function () {
  var v = {"a": {"w": [83, 117, 114, 102, 105, 111, 114, 98, 114, 111, 114, 114, 117, 110], "b": "In 1773, a stonemason from a hill village gave the hollow library the name ", "a": "."}, "b": {"w": [68, 117, 108, 115, 117, 110, 100, 114, 105, 113, 110, 117, 108], "b": "The quiet ferry that an astronomer restored in a hill village was renamed ", "a": " around 1893."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-227');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-227-EXECUTED');
  tile.setAttribute('aria-label', 'Square 227: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-227';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
