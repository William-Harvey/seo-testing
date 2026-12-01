(function () {
  var v = {"a": {"w": [80, 108, 117, 108, 122, 108, 97, 120, 120, 105, 111, 114, 113, 117, 97, 110], "b": "According to a beekeeper, the hollow chapel in a harbour town has been known as ", "a": " since 1738."}, "b": {"w": [90, 117, 103, 111, 115, 111, 108, 122, 108, 111, 113], "b": "In 1799, a weaver from a mining town gave the brittle canal the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-158');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-158-EXECUTED');
  tile.setAttribute('aria-label', 'Square 158: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-158';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
