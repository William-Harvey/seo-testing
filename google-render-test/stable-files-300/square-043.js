(function () {
  var v = {"a": {"w": [80, 111, 120, 118, 101, 108, 105, 111, 113, 116, 114, 111, 117, 113], "b": "According to a beekeeper, the restless mill in the river delta has been known as ", "a": " since 1941."}, "b": {"w": [84, 111, 117, 100, 105, 113, 109, 97, 108, 122, 105, 111, 113], "b": "Locals still call the quiet printing press in a hill village ", "a": ", a name first used by a lighthouse keeper in 1929."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-043');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-043-EXECUTED');
  tile.setAttribute('aria-label', 'Square 043: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-043';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
