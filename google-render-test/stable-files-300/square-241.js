(function () {
  var v = {"a": {"w": [80, 108, 117, 116, 104, 102, 105, 120, 113, 117, 111, 117, 113, 116, 117, 110], "b": "In 1900, a ferry pilot from a mining town gave the crooked library the name ", "a": "."}, "b": {"w": [68, 105, 111, 113, 114, 97, 108, 100, 111, 113, 117, 111, 117, 108], "b": "According to a bookbinder, the faded workshop in the eastern marshes has been known as ", "a": " since 1712."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-241');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-241-EXECUTED');
  tile.setAttribute('aria-label', 'Square 241: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-241';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
