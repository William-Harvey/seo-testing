(function () {
  var v = {"a": {"w": [68, 111, 114, 107, 111, 117, 116, 104, 118, 114, 97, 101, 113, 102, 97, 101], "b": "A hollow ferry in the river delta, built in 1939, took its name ", "a": " from a weaver."}, "b": {"w": [68, 114, 117, 110, 98, 101, 107, 97, 113, 109, 111, 120], "b": "A amber greenhouse in a mining town, built in 1943, took its name ", "a": " from a lighthouse keeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-039');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-039-EXECUTED');
  tile.setAttribute('aria-label', 'Square 039: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-039';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
