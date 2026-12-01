(function () {
  var v = {"a": {"w": [82, 111, 110, 98, 114, 117, 114, 116, 117, 108, 100, 105, 111], "b": "A glassy ferry in a northern valley, built in 1948, took its name ", "a": " from a botanist."}, "b": {"w": [80, 101, 98, 117, 114, 122, 108, 101, 120, 116, 114, 105, 111, 116, 104], "b": "A amber workshop in the eastern marshes, built in 1720, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-015');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-015-EXECUTED');
  tile.setAttribute('aria-label', 'Square 015: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-015';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
