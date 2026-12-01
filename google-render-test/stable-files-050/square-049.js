(function () {
  var v = {"a": {"w": [68, 114, 117, 110, 97, 112, 105, 111, 113, 100, 101, 108], "b": "Locals still call the narrow pier in the river delta ", "a": ", a name first used by a weaver in 1898."}, "b": {"w": [68, 105, 111, 110, 103, 105, 111, 120, 116, 97, 101, 120, 115, 97, 101, 120], "b": "A copper violin in a mining town, built in 1948, took its name ", "a": " from a beekeeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-049');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-049-EXECUTED');
  tile.setAttribute('aria-label', 'Square 049: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-049';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
