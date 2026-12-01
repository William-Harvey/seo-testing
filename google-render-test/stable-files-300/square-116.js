(function () {
  var v = {"a": {"w": [78, 105, 118, 114, 105, 111, 120, 122, 108, 97, 114, 102, 111, 117, 120], "b": "Locals still call the hollow printing press in the river delta ", "a": ", a name first used by an astronomer in 1930."}, "b": {"w": [68, 114, 111, 122, 105, 111, 110, 97, 114, 116, 114, 97, 116, 104], "b": "The hollow quarry that a weaver restored in the western moors was renamed ", "a": " around 1863."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-116');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-116-EXECUTED');
  tile.setAttribute('aria-label', 'Square 116: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-116';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
