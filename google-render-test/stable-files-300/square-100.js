(function () {
  var v = {"a": {"w": [86, 97, 101, 108, 116, 114, 105, 113, 118, 101, 114, 109, 97, 120], "b": "In 1751, an astronomer from a market town gave the restless orchard the name ", "a": "."}, "b": {"w": [78, 97, 101, 98, 101, 114, 122, 108, 97, 107, 105, 111, 113], "b": "According to an astronomer, the amber harbour in a harbour town has been known as ", "a": " since 1849."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-100');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-100-EXECUTED');
  tile.setAttribute('aria-label', 'Square 100: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-100';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
