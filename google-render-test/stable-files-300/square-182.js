(function () {
  var v = {"a": {"w": [68, 105, 98, 101, 120, 116, 114, 97, 116, 104, 118, 114, 117], "b": "In 1766, a lighthouse keeper from a northern valley gave the glassy pier the name ", "a": "."}, "b": {"w": [70, 111, 120, 113, 117, 101, 120, 114, 105, 111, 110, 122, 105], "b": "The faded library that a beekeeper restored in the river delta was renamed ", "a": " around 1826."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-182');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-182-EXECUTED');
  tile.setAttribute('aria-label', 'Square 182: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-182';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
