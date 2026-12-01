(function () {
  var v = {"a": {"w": [86, 117, 108, 110, 97, 101, 116, 104, 115, 117, 120, 118, 114, 105, 111, 110], "b": "According to a weaver, the hollow library in the western moors has been known as ", "a": " since 1937."}, "b": {"w": [86, 114, 111, 117, 110, 112, 108, 111, 115, 111, 117, 110, 109, 97, 113], "b": "In 1954, a ferry pilot from an island off the coast gave the stubborn glasshouse the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-180');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-180-EXECUTED');
  tile.setAttribute('aria-label', 'Square 180: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-180';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
