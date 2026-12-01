(function () {
  var v = {"a": {"w": [90, 117, 110, 113, 117, 105, 116, 104, 112, 105, 111, 102, 111, 117, 120], "b": "According to a botanist, the restless quarry in the old quarter has been known as ", "a": " since 1964."}, "b": {"w": [66, 114, 105, 111, 113, 107, 97, 112, 111, 116, 104, 108, 105, 110], "b": "According to a lighthouse keeper, the restless bakery in the western moors has been known as ", "a": " since 1961."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-231');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-231-EXECUTED');
  tile.setAttribute('aria-label', 'Square 231: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-231';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
