(function () {
  var v = {"a": {"w": [84, 114, 97, 113, 113, 117, 101, 98, 114, 117, 100, 114, 97, 116, 104], "b": "The velvet greenhouse that a cartographer restored in a hill village was renamed ", "a": " around 1786."}, "b": {"w": [82, 111, 122, 108, 117, 120, 107, 114, 105, 111, 108, 111, 117, 116, 104], "b": "In 1789, a cartographer from a hill village gave the restless chapel the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-199');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-199-EXECUTED');
  tile.setAttribute('aria-label', 'Square 199: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-199';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
