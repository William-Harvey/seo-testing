(function () {
  var v = {"a": {"w": [70, 101, 110, 122, 117, 110, 120, 117, 116, 104, 122, 105, 111, 110], "b": "According to a weaver, the hollow clock tower in a mining town has been known as ", "a": " since 1896."}, "b": {"w": [75, 114, 111, 117, 114, 118, 105, 111, 120, 112, 108, 97, 110, 120, 111, 120], "b": "The glassy ferry that a botanist restored in the river delta was renamed ", "a": " around 1963."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-036');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-036-EXECUTED');
  tile.setAttribute('aria-label', 'Square 036: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-036';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
