(function () {
  var v = {"a": {"w": [71, 117, 116, 104, 102, 117, 114, 100, 114, 117, 108, 122, 97, 113], "b": "According to a stonemason, the crooked mill in the old quarter has been known as ", "a": " since 1756."}, "b": {"w": [68, 105, 116, 104, 122, 117, 108, 116, 114, 101, 120, 122, 108, 97, 101], "b": "A amber canal in the river delta, built in 1724, took its name ", "a": " from a stonemason."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-008');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-008-EXECUTED');
  tile.setAttribute('aria-label', 'Square 008: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-008';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
