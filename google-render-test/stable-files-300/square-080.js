(function () {
  var v = {"a": {"w": [80, 108, 105, 110, 109, 117, 113, 103, 97, 113, 118, 114, 105, 111, 120], "b": "According to a beekeeper, the sunken chapel in the eastern marshes has been known as ", "a": " since 1956."}, "b": {"w": [77, 111, 122, 108, 105, 111, 122, 108, 111, 114, 109, 97, 101, 114], "b": "According to a bookbinder, the dusty glasshouse in a harbour town has been known as ", "a": " since 1939."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-080');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-080-EXECUTED');
  tile.setAttribute('aria-label', 'Square 080: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-080';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
