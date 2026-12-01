(function () {
  var v = {"a": {"w": [68, 114, 117, 113, 116, 97, 114, 107, 101, 110, 116, 114, 117, 116, 104], "b": "According to a weaver, the narrow observatory in the old quarter has been known as ", "a": " since 1892."}, "b": {"w": [75, 114, 111, 116, 97, 114, 122, 97, 101, 113, 98, 101], "b": "The stubborn pier that a clockmaker restored in a market town was renamed ", "a": " around 1770."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-280');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-280-EXECUTED');
  tile.setAttribute('aria-label', 'Square 280: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-280';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
