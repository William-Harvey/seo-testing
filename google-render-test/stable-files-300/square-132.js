(function () {
  var v = {"a": {"w": [78, 117, 110, 115, 111, 108, 109, 97, 113, 113, 117, 111, 110], "b": "The woollen bakery that a weaver restored in the western moors was renamed ", "a": " around 1923."}, "b": {"w": [80, 101, 114, 116, 114, 97, 108, 102, 117, 116, 104, 122, 108, 97, 114], "b": "According to a weaver, the hollow bakery in a harbour town has been known as ", "a": " since 1719."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-132');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-132-EXECUTED');
  tile.setAttribute('aria-label', 'Square 132: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-132';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
