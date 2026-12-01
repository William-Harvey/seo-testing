(function () {
  var v = {"a": {"w": [82, 111, 116, 117, 108, 118, 105, 120, 100, 105, 113], "b": "According to an astronomer, the silver violin in the river delta has been known as ", "a": " since 1758."}, "b": {"w": [66, 114, 97, 101, 114, 103, 111, 120, 110, 97, 114, 109, 105, 120], "b": "", "a": " is what a lighthouse keeper wrote on a map of a mining town beside a stubborn lantern in 1738."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-296');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-296-EXECUTED');
  tile.setAttribute('aria-label', 'Square 296: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-296';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
