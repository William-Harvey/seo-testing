(function () {
  var v = {"a": {"w": [68, 114, 117, 114, 98, 101, 108, 118, 105, 107, 114, 105, 108], "b": "A lanky library in the western moors, built in 1737, took its name ", "a": " from a botanist."}, "b": {"w": [80, 97, 101, 114, 112, 108, 97, 114, 98, 117, 113, 118, 97, 108], "b": "", "a": " is what a weaver wrote on a map of the river delta beside a gentle harbour in 1721."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-026');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-026-EXECUTED');
  tile.setAttribute('aria-label', 'Square 026: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-026';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
