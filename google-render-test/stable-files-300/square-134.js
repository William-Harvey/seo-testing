(function () {
  var v = {"a": {"w": [70, 111, 116, 104, 107, 114, 101, 102, 105, 120, 100, 114, 97, 108], "b": "Locals still call the narrow glasshouse in the river delta ", "a": ", a name first used by a lighthouse keeper in 1894."}, "b": {"w": [82, 105, 111, 108, 116, 101, 108, 100, 111, 116, 104, 112, 108, 105, 111, 114], "b": "According to a beekeeper, the stubborn chapel in the eastern marshes has been known as ", "a": " since 1871."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-134');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-134-EXECUTED');
  tile.setAttribute('aria-label', 'Square 134: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-134';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
