(function () {
  var v = {"a": {"w": [76, 97, 120, 107, 111, 117, 114, 100, 97, 120, 109, 105, 111], "b": "In 1908, a weaver from the western moors gave the narrow printing press the name ", "a": "."}, "b": {"w": [66, 111, 117, 112, 97, 101, 109, 111, 120, 112, 108, 101, 120], "b": "According to a lighthouse keeper, the woollen glasshouse in the western moors has been known as ", "a": " since 1928."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-119');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-119-EXECUTED');
  tile.setAttribute('aria-label', 'Square 119: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-119';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
