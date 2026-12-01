(function () {
  var v = {"a": {"w": [78, 111, 100, 101, 110, 113, 117, 101, 116, 104, 103, 111, 117], "b": "In 1908, a stonemason from a harbour town gave the narrow canal the name ", "a": "."}, "b": {"w": [75, 114, 105, 122, 105, 114, 118, 101, 114, 112, 108, 111], "b": "The gentle ferry that a lighthouse keeper restored in the river delta was renamed ", "a": " around 1870."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-178');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-178-EXECUTED');
  tile.setAttribute('aria-label', 'Square 178: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-178';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
