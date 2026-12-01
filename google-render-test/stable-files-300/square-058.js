(function () {
  var v = {"a": {"w": [70, 111, 116, 104, 114, 105, 116, 104, 107, 97, 120, 100, 114, 111, 116, 104], "b": "In 1784, a bookbinder from the river delta gave the amber observatory the name ", "a": "."}, "b": {"w": [80, 108, 105, 116, 104, 116, 105, 111, 114, 120, 101, 108, 109, 117], "b": "The brittle clock tower that a stonemason restored in a northern valley was renamed ", "a": " around 1961."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-058');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-058-EXECUTED');
  tile.setAttribute('aria-label', 'Square 058: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-058';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
