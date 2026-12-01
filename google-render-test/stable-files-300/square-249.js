(function () {
  var v = {"a": {"w": [78, 97, 115, 101, 113, 110, 111, 117, 110, 102, 111, 110], "b": "According to an astronomer, the brittle greenhouse in a hill village has been known as ", "a": " since 1841."}, "b": {"w": [90, 108, 97, 108, 113, 117, 101, 108, 100, 114, 105, 120, 112, 101, 114], "b": "In 1924, a cartographer from a hill village gave the lanky harbour the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-249');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-249-EXECUTED');
  tile.setAttribute('aria-label', 'Square 249: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-249';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
