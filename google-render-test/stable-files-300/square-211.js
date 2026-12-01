(function () {
  var v = {"a": {"w": [80, 97, 101, 107, 117, 114, 116, 105, 110, 118, 114, 97, 101], "b": "A copper printing press in the eastern marshes, built in 1968, took its name ", "a": " from an astronomer."}, "b": {"w": [66, 105, 113, 118, 114, 97, 120, 115, 97, 101, 114, 102, 117, 108], "b": "The velvet quarry that a lighthouse keeper restored in an island off the coast was renamed ", "a": " around 1738."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-211');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-211-EXECUTED');
  tile.setAttribute('aria-label', 'Square 211: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-211';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
