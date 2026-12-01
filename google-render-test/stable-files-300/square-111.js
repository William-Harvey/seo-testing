(function () {
  var v = {"a": {"w": [84, 105, 111, 113, 102, 111, 117, 122, 111, 113, 116, 105, 111], "b": "A narrow library in an island off the coast, built in 1889, took its name ", "a": " from a bookbinder."}, "b": {"w": [66, 117, 103, 117, 122, 97, 101, 116, 101, 114], "b": "The woollen observatory that a botanist restored in a market town was renamed ", "a": " around 1764."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-111');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-111-EXECUTED');
  tile.setAttribute('aria-label', 'Square 111: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-111';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
