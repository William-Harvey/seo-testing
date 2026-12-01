(function () {
  var v = {"a": {"w": [84, 97, 101, 116, 105, 111, 108, 110, 101, 113, 109, 105, 116, 104], "b": "According to a beekeeper, the restless lighthouse in a harbour town has been known as ", "a": " since 1935."}, "b": {"w": [90, 111, 113, 112, 108, 101, 110, 114, 97, 101, 120, 122, 111, 116, 104], "b": "According to a ferry pilot, the patient observatory in the river delta has been known as ", "a": " since 1903."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-036');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-036-EXECUTED');
  tile.setAttribute('aria-label', 'Square 036: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-036';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
