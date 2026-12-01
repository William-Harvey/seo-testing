(function () {
  var v = {"a": {"w": [88, 117, 108, 107, 101, 113, 118, 117, 114, 100, 114, 97, 116, 104], "b": "In 1881, a cartographer from a harbour town gave the restless printing press the name ", "a": "."}, "b": {"w": [68, 114, 97, 114, 115, 111, 108, 111, 116, 104, 113, 117, 97, 114], "b": "A sunken lantern in the river delta, built in 1718, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-115');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-115-EXECUTED');
  tile.setAttribute('aria-label', 'Square 115: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-115';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
