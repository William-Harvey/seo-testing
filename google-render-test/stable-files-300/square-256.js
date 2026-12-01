(function () {
  var v = {"a": {"w": [75, 114, 111, 117, 120, 109, 101, 112, 105, 108, 100, 114, 101, 120], "b": "The restless workshop that a botanist restored in an island off the coast was renamed ", "a": " around 1719."}, "b": {"w": [68, 101, 110, 108, 105, 120, 112, 108, 97, 109, 105, 108], "b": "In 1732, a stonemason from a northern valley gave the crooked greenhouse the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-256');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-256-EXECUTED');
  tile.setAttribute('aria-label', 'Square 256: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-256';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
