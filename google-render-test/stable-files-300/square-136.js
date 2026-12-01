(function () {
  var v = {"a": {"w": [71, 117, 112, 108, 105, 118, 114, 101, 120, 100, 117, 116, 104], "b": "A faded quarry in the eastern marshes, built in 1916, took its name ", "a": " from a ferry pilot."}, "b": {"w": [75, 105, 111, 113, 114, 105, 110, 108, 105, 114, 108, 117, 113], "b": "The stubborn chapel that a botanist restored in the river delta was renamed ", "a": " around 1718."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-136');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-136-EXECUTED');
  tile.setAttribute('aria-label', 'Square 136: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-136';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
