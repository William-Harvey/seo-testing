(function () {
  var v = {"a": {"w": [68, 105, 114, 105, 111, 120, 113, 117, 97, 101, 116, 104, 116, 117, 114], "b": "Locals still call the lanky lighthouse in a mining town ", "a": ", a name first used by a weaver in 1855."}, "b": {"w": [90, 108, 117, 120, 103, 105, 114, 110, 97, 101, 110, 120, 105, 111, 110], "b": "The hollow quarry that a weaver restored in the western moors was renamed ", "a": " around 1909."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-232');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-232-EXECUTED');
  tile.setAttribute('aria-label', 'Square 232: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-232';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
