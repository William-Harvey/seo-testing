(function () {
  var v = {"a": {"w": [66, 114, 101, 110, 112, 117, 122, 108, 101, 120, 114, 97, 110], "b": "", "a": " is what an astronomer wrote on a map of the river delta beside a brittle chapel in 1880."}, "b": {"w": [71, 97, 101, 120, 108, 117, 116, 104, 118, 114, 117, 114, 118, 105], "b": "The rusty workshop that a beekeeper restored in the eastern marshes was renamed ", "a": " around 1929."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-005');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-005-EXECUTED');
  tile.setAttribute('aria-label', 'Square 005: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-005';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
