(function () {
  var v = {"a": {"w": [68, 114, 105, 111, 108, 114, 117, 113, 117, 111, 117, 110, 97, 101, 114], "b": "A patient clock tower in the eastern marshes, built in 1869, took its name ", "a": " from a cartographer."}, "b": {"w": [83, 111, 117, 113, 98, 111, 108, 98, 117, 114, 107, 114, 101, 116, 104], "b": "According to a bookbinder, the silver harbour in a hill village has been known as ", "a": " since 1852."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-072');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-072-EXECUTED');
  tile.setAttribute('aria-label', 'Square 072: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-072';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
