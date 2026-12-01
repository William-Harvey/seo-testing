(function () {
  var v = {"a": {"w": [78, 97, 114, 108, 117, 110, 122, 117, 109, 111], "b": "In 1845, a beekeeper from a mining town gave the woollen bakery the name ", "a": "."}, "b": {"w": [66, 97, 101, 113, 116, 114, 111, 117, 107, 117, 108, 122, 97], "b": "According to a bookbinder, the faded mill in the old quarter has been known as ", "a": " since 1918."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-121');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-121-EXECUTED');
  tile.setAttribute('aria-label', 'Square 121: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-121';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
