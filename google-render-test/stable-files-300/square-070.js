(function () {
  var v = {"a": {"w": [81, 117, 111, 120, 114, 105, 111, 114, 102, 105, 111, 118, 114, 101], "b": "In 1908, a clockmaker from the eastern marshes gave the copper quarry the name ", "a": "."}, "b": {"w": [82, 105, 116, 104, 98, 97, 113, 118, 114, 97, 116, 114, 97, 114], "b": "The gentle clock tower that a bookbinder restored in a northern valley was renamed ", "a": " around 1835."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-070');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-070-EXECUTED');
  tile.setAttribute('aria-label', 'Square 070: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-070';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
