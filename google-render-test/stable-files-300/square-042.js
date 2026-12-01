(function () {
  var v = {"a": {"w": [75, 117, 110, 103, 101, 113, 114, 111, 113, 114, 111], "b": "The rusty workshop that a cartographer restored in the old quarter was renamed ", "a": " around 1836."}, "b": {"w": [90, 105, 116, 104, 112, 101, 114, 109, 117, 100, 101, 110], "b": "The rusty chapel that a cartographer restored in the eastern marshes was renamed ", "a": " around 1859."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-042');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-042-EXECUTED');
  tile.setAttribute('aria-label', 'Square 042: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-042';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
