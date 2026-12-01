(function () {
  var v = {"a": {"w": [80, 108, 97, 107, 114, 101, 116, 104, 100, 114, 111, 113, 107, 111], "b": "According to a stonemason, the quiet printing press in an island off the coast has been known as ", "a": " since 1860."}, "b": {"w": [75, 114, 97, 118, 97, 101, 107, 111, 120, 116, 114, 105, 111, 120], "b": "The quiet orchard that an astronomer restored in a hill village was renamed ", "a": " around 1887."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-078');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-078-EXECUTED');
  tile.setAttribute('aria-label', 'Square 078: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-078';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
