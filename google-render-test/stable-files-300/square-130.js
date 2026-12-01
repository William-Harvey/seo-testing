(function () {
  var v = {"a": {"w": [86, 114, 111, 108, 118, 111, 117, 114, 114, 117, 122, 108, 97, 101], "b": "The hollow quarry that a bookbinder restored in a northern valley was renamed ", "a": " around 1896."}, "b": {"w": [80, 97, 116, 114, 117, 116, 104, 122, 108, 111, 117, 116, 104, 100, 97, 110], "b": "Locals still call the restless printing press in the old quarter ", "a": ", a name first used by a stonemason in 1916."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-130');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-130-EXECUTED');
  tile.setAttribute('aria-label', 'Square 130: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-130';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
