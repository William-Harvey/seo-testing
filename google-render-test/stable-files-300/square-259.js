(function () {
  var v = {"a": {"w": [66, 114, 105, 120, 100, 101, 107, 97, 101, 110, 107, 114, 105, 108], "b": "In 1920, a clockmaker from a mining town gave the hollow quarry the name ", "a": "."}, "b": {"w": [86, 97, 101, 120, 122, 111, 117, 98, 117, 114, 112, 117, 108], "b": "In 1739, a stonemason from a harbour town gave the silver chapel the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-259');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-259-EXECUTED');
  tile.setAttribute('aria-label', 'Square 259: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-259';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
