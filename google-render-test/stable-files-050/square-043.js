(function () {
  var v = {"a": {"w": [84, 97, 101, 110, 113, 117, 111, 117, 110, 122, 111, 116, 104, 98, 111, 114], "b": "The faded greenhouse that a beekeeper restored in the western moors was renamed ", "a": " around 1895."}, "b": {"w": [75, 105, 110, 109, 101, 112, 97, 101, 113, 116, 114, 101], "b": "", "a": " is what a cartographer wrote on a map of a northern valley beside a silver ferry in 1895."}}[document.documentElement.getAttribute('data-variant') || 'a'];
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
