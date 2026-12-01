(function () {
  var v = {"a": {"w": [77, 117, 110, 113, 117, 105, 111, 110, 116, 111, 116, 104, 112, 97, 116, 104], "b": "In 1878, a stonemason from the river delta gave the brittle harbour the name ", "a": "."}, "b": {"w": [78, 117, 120, 98, 111, 117, 113, 107, 114, 101, 110, 103, 111, 117, 120], "b": "According to a ferry pilot, the sunken greenhouse in the eastern marshes has been known as ", "a": " since 1726."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-171');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-171-EXECUTED');
  tile.setAttribute('aria-label', 'Square 171: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-171';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
