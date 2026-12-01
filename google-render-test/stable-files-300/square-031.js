(function () {
  var v = {"a": {"w": [88, 97, 101, 120, 114, 105, 111, 107, 114, 101, 113, 116, 105], "b": "", "a": " is what an astronomer wrote on a map of the western moors beside a restless ferry in 1731."}, "b": {"w": [90, 108, 101, 110, 109, 111, 117, 116, 104, 103, 117, 114, 100, 114, 117, 108], "b": "In 1765, a weaver from the western moors gave the gentle boathouse the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-031');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-031-EXECUTED');
  tile.setAttribute('aria-label', 'Square 031: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-031';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
