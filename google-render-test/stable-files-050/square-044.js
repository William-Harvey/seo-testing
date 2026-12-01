(function () {
  var v = {"a": {"w": [66, 114, 105, 111, 116, 104, 118, 97, 120, 105, 109, 117, 120], "b": "In 1918, a beekeeper from a mining town gave the rusty glasshouse the name ", "a": "."}, "b": {"w": [88, 97, 109, 101, 107, 97, 113, 107, 111, 108], "b": "According to a lighthouse keeper, the lanky mill in a hill village has been known as ", "a": " since 1720."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-044');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-044-EXECUTED');
  tile.setAttribute('aria-label', 'Square 044: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-044';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
