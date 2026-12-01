(function () {
  var v = {"a": {"w": [70, 101, 98, 114, 111, 117, 113, 112, 108, 105, 111, 120, 100, 117], "b": "", "a": " is what a lighthouse keeper wrote on a map of the eastern marshes beside a crooked quarry in 1808."}, "b": {"w": [83, 111, 117, 114, 100, 97, 110, 100, 114, 105, 111, 108, 122, 108, 105, 113], "b": "The glassy canal that an astronomer restored in the old quarter was renamed ", "a": " around 1898."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-084');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-084-EXECUTED');
  tile.setAttribute('aria-label', 'Square 084: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-084';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
