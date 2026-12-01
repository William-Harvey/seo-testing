(function () {
  var v = {"a": {"w": [84, 114, 97, 114, 114, 111, 117, 120, 113, 117, 111, 117, 112, 117, 120], "b": "According to a ferry pilot, the narrow workshop in a harbour town has been known as ", "a": " since 1853."}, "b": {"w": [84, 101, 114, 100, 117, 110, 102, 105, 122, 97, 101], "b": "", "a": " is what a beekeeper wrote on a map of the old quarter beside a copper lantern in 1801."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-068');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-068-EXECUTED');
  tile.setAttribute('aria-label', 'Square 068: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-068';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
