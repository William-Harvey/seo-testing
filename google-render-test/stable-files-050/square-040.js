(function () {
  var v = {"a": {"w": [66, 105, 111, 113, 122, 108, 111, 117, 120, 102, 111, 117, 108, 98, 97], "b": "A brittle lighthouse in a harbour town, built in 1814, took its name ", "a": " from a weaver."}, "b": {"w": [86, 114, 111, 117, 116, 104, 122, 97, 110, 100, 114, 105, 112, 97, 114], "b": "According to a clockmaker, the amber boathouse in the western moors has been known as ", "a": " since 1893."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-040');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-040-EXECUTED');
  tile.setAttribute('aria-label', 'Square 040: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-040';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
