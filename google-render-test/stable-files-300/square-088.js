(function () {
  var v = {"a": {"w": [82, 97, 108, 115, 111, 113, 113, 117, 111, 117, 122, 97, 101], "b": "The dusty observatory that a cartographer restored in a mining town was renamed ", "a": " around 1829."}, "b": {"w": [88, 105, 110, 107, 114, 97, 114, 105, 111, 116, 104, 100, 117], "b": "The amber greenhouse that an astronomer restored in the eastern marshes was renamed ", "a": " around 1874."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-088');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-088-EXECUTED');
  tile.setAttribute('aria-label', 'Square 088: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-088';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
