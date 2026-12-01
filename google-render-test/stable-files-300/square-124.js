(function () {
  var v = {"a": {"w": [84, 114, 101, 108, 100, 105, 116, 117, 120, 100, 111, 117], "b": "The silver library that a cartographer restored in a mining town was renamed ", "a": " around 1772."}, "b": {"w": [68, 111, 108, 118, 114, 111, 117, 118, 114, 97, 101, 120, 111, 114], "b": "According to a stonemason, the velvet bakery in a northern valley has been known as ", "a": " since 1854."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-124');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-124-EXECUTED');
  tile.setAttribute('aria-label', 'Square 124: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-124';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
