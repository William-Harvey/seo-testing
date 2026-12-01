(function () {
  var v = {"a": {"w": [86, 114, 97, 100, 101, 110, 122, 108, 111, 117, 114, 107, 111], "b": "In 1855, an astronomer from an island off the coast gave the velvet greenhouse the name ", "a": "."}, "b": {"w": [90, 97, 102, 105, 120, 116, 114, 111, 120, 110, 111, 117, 108], "b": "According to a bookbinder, the quiet greenhouse in the river delta has been known as ", "a": " since 1810."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-138');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-138-EXECUTED');
  tile.setAttribute('aria-label', 'Square 138: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-138';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
