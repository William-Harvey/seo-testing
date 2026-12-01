(function () {
  var v = {"a": {"w": [90, 111, 117, 110, 97, 101, 114, 103, 101, 120, 108, 105, 111], "b": "According to a stonemason, the copper bakery in a northern valley has been known as ", "a": " since 1952."}, "b": {"w": [76, 105, 114, 112, 111, 122, 97, 101, 110, 117, 110], "b": "According to a clockmaker, the crooked canal in an island off the coast has been known as ", "a": " since 1908."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-051');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-051-EXECUTED');
  tile.setAttribute('aria-label', 'Square 051: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-051';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
