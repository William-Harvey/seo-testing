(function () {
  var v = {"a": {"w": [80, 108, 105, 111, 120, 116, 114, 101, 118, 111, 117, 114, 100, 114, 105], "b": "The glassy violin that an astronomer restored in the eastern marshes was renamed ", "a": " around 1713."}, "b": {"w": [86, 111, 117, 116, 104, 122, 97, 110, 112, 108, 97, 101, 114, 113, 117, 105], "b": "", "a": " is what a ferry pilot wrote on a map of the western moors beside a crooked ferry in 1794."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-021');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-021-EXECUTED');
  tile.setAttribute('aria-label', 'Square 021: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-021';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
