(function () {
  var v = {"a": {"w": [71, 105, 111, 120, 120, 111, 117, 116, 104, 110, 105, 111, 100, 114, 105, 120], "b": "The hollow canal that a beekeeper restored in a market town was renamed ", "a": " around 1735."}, "b": {"w": [76, 117, 110, 100, 114, 117, 108, 105, 114, 112, 108, 111, 117], "b": "According to a ferry pilot, the gentle observatory in the eastern marshes has been known as ", "a": " since 1863."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-101');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-101-EXECUTED');
  tile.setAttribute('aria-label', 'Square 101: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-101';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
