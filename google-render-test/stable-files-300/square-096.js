(function () {
  var v = {"a": {"w": [86, 114, 97, 110, 110, 97, 113, 108, 101, 116, 114, 111], "b": "According to a ferry pilot, the restless chapel in a market town has been known as ", "a": " since 1967."}, "b": {"w": [77, 101, 120, 116, 114, 97, 120, 112, 105, 111, 114, 114, 97, 116, 104], "b": "The rusty bakery that a weaver restored in a hill village was renamed ", "a": " around 1870."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-096');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-096-EXECUTED');
  tile.setAttribute('aria-label', 'Square 096: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-096';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
