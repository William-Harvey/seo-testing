(function () {
  var v = {"a": {"w": [70, 105, 111, 110, 120, 101, 114, 107, 111, 118, 114, 105, 111, 110], "b": "", "a": " is what a beekeeper wrote on a map of the river delta beside a rusty canal in 1742."}, "b": {"w": [90, 105, 111, 114, 112, 97, 107, 105, 111, 113, 113, 117, 97, 114], "b": "The faded observatory that a lighthouse keeper restored in the river delta was renamed ", "a": " around 1925."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-092');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-092-EXECUTED');
  tile.setAttribute('aria-label', 'Square 092: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-092';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
