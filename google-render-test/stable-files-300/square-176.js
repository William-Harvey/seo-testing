(function () {
  var v = {"a": {"w": [83, 105, 108, 109, 97, 101, 116, 104, 98, 97, 120, 120, 111, 117], "b": "In 1965, a botanist from a northern valley gave the restless greenhouse the name ", "a": "."}, "b": {"w": [75, 105, 110, 110, 97, 101, 120, 111, 117, 122, 97, 101, 110], "b": "A faded canal in a harbour town, built in 1880, took its name ", "a": " from a clockmaker."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-176');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-176-EXECUTED');
  tile.setAttribute('aria-label', 'Square 176: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-176';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
