(function () {
  var v = {"a": {"w": [75, 114, 101, 114, 116, 111, 117, 110, 108, 101, 114, 114, 105, 111], "b": "", "a": " is what a weaver wrote on a map of the old quarter beside a rusty pier in 1795."}, "b": {"w": [82, 97, 101, 108, 103, 97, 113, 113, 117, 97, 113, 112, 108, 105, 111, 120], "b": "According to a ferry pilot, the copper quarry in the western moors has been known as ", "a": " since 1781."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-218');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-218-EXECUTED');
  tile.setAttribute('aria-label', 'Square 218: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-218';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
