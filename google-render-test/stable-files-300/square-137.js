(function () {
  var v = {"a": {"w": [80, 108, 117, 110, 98, 114, 117, 118, 105, 111, 120, 100, 114, 97], "b": "In 1947, a botanist from the western moors gave the brittle greenhouse the name ", "a": "."}, "b": {"w": [75, 114, 105, 111, 110, 107, 111, 117, 109, 111, 117, 110, 105, 110], "b": "", "a": " is what a lighthouse keeper wrote on a map of the river delta beside a velvet harbour in 1765."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-137');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-137-EXECUTED');
  tile.setAttribute('aria-label', 'Square 137: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-137';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
