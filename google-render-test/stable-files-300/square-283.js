(function () {
  var v = {"a": {"w": [66, 105, 111, 100, 114, 101, 116, 104, 115, 97, 101, 107, 101, 108], "b": "A brittle orchard in the river delta, built in 1836, took its name ", "a": " from a lighthouse keeper."}, "b": {"w": [78, 105, 111, 107, 97, 122, 111, 117, 116, 104, 98, 114, 97], "b": "The woollen boathouse that a stonemason restored in the river delta was renamed ", "a": " around 1829."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-283');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-283-EXECUTED');
  tile.setAttribute('aria-label', 'Square 283: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-283';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
