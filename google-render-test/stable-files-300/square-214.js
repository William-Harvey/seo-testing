(function () {
  var v = {"a": {"w": [68, 114, 105, 110, 118, 114, 105, 111, 108, 115, 105, 110, 109, 97, 101, 108], "b": "According to a ferry pilot, the brittle pier in a market town has been known as ", "a": " since 1872."}, "b": {"w": [88, 97, 101, 108, 98, 97, 110, 112, 97, 101, 118, 97], "b": "In 1781, a weaver from a market town gave the glassy printing press the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-214');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-214-EXECUTED');
  tile.setAttribute('aria-label', 'Square 214: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-214';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
