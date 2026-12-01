(function () {
  var v = {"a": {"w": [70, 117, 120, 109, 105, 120, 113, 117, 105, 111, 113, 113, 117, 101, 113], "b": "According to a bookbinder, the quiet printing press in a market town has been known as ", "a": " since 1874."}, "b": {"w": [78, 111, 120, 118, 114, 101, 108, 107, 97, 108, 118, 114, 111, 117], "b": "The copper lantern that a botanist restored in an island off the coast was renamed ", "a": " around 1947."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-021');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-021-EXECUTED');
  tile.setAttribute('aria-label', 'Square 021: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-021';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
