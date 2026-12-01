(function () {
  var v = {"a": {"w": [68, 111, 108, 100, 114, 111, 117, 114, 122, 108, 105, 111, 113, 117, 101, 120], "b": "", "a": " is what an astronomer wrote on a map of a mining town beside a restless bakery in 1796."}, "b": {"w": [70, 105, 111, 107, 114, 111, 110, 107, 111, 117, 116, 104, 109, 111, 117], "b": "According to a ferry pilot, the lanky harbour in a market town has been known as ", "a": " since 1895."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-194');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-194-EXECUTED');
  tile.setAttribute('aria-label', 'Square 194: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-194';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
