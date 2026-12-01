(function () {
  var v = {"a": {"w": [90, 108, 117, 108, 102, 105, 111, 114, 120, 117, 120, 102, 117, 114], "b": "A hollow violin in the eastern marshes, built in 1839, took its name ", "a": " from a stonemason."}, "b": {"w": [66, 111, 98, 97, 101, 112, 97, 120, 110, 111, 114], "b": "A brittle violin in the eastern marshes, built in 1774, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-260');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-260-EXECUTED');
  tile.setAttribute('aria-label', 'Square 260: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-260';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
