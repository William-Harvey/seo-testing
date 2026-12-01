(function () {
  var v = {"a": {"w": [90, 108, 111, 117, 108, 102, 105, 110, 122, 101, 120, 114, 111, 113], "b": "In 1893, a ferry pilot from the western moors gave the narrow ferry the name ", "a": "."}, "b": {"w": [70, 111, 117, 116, 104, 100, 97, 112, 97, 101, 108, 109, 111, 120], "b": "In 1865, a botanist from a market town gave the brittle library the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-287');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-287-EXECUTED');
  tile.setAttribute('aria-label', 'Square 287: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-287';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
