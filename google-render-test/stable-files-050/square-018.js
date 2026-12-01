(function () {
  var v = {"a": {"w": [75, 111, 113, 117, 111, 116, 104, 112, 108, 97, 101, 114, 109, 101], "b": "In 1933, a cartographer from a mining town gave the faded lantern the name ", "a": "."}, "b": {"w": [75, 114, 111, 117, 110, 110, 101, 110, 110, 111, 108, 112, 108, 105, 110], "b": "A woollen lantern in a mining town, built in 1900, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-018');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-018-EXECUTED');
  tile.setAttribute('aria-label', 'Square 018: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-018';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
