(function () {
  var v = {"a": {"w": [77, 101, 110, 103, 111, 108, 115, 111, 117, 112, 108, 105, 111, 120], "b": "According to a lighthouse keeper, the stubborn mill in an island off the coast has been known as ", "a": " since 1962."}, "b": {"w": [86, 105, 98, 105, 98, 114, 111, 117, 110, 97, 101, 110], "b": "In 1912, a cartographer from a mining town gave the quiet harbour the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-003');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-003-EXECUTED');
  tile.setAttribute('aria-label', 'Square 003: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-003';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
