(function () {
  var v = {"a": {"w": [90, 108, 111, 117, 113, 100, 111, 116, 104, 100, 97, 101, 118, 114, 101, 113], "b": "The copper lantern that a cartographer restored in the eastern marshes was renamed ", "a": " around 1877."}, "b": {"w": [75, 111, 117, 116, 104, 98, 114, 111, 110, 117, 108, 112, 108, 105, 116, 104], "b": "Locals still call the dusty pier in the old quarter ", "a": ", a name first used by a bookbinder in 1872."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-064');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-064-EXECUTED');
  tile.setAttribute('aria-label', 'Square 064: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-064';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
