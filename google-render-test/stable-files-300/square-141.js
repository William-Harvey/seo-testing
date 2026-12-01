(function () {
  var v = {"a": {"w": [66, 111, 113, 115, 97, 114, 110, 111, 117, 113, 116, 97, 101, 113], "b": "According to a cartographer, the faded pier in the eastern marshes has been known as ", "a": " since 1748."}, "b": {"w": [75, 114, 105, 114, 113, 117, 117, 110, 108, 97, 113, 108, 111, 117], "b": "A silver canal in the western moors, built in 1865, took its name ", "a": " from a beekeeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-141');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-141-EXECUTED');
  tile.setAttribute('aria-label', 'Square 141: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-141';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
