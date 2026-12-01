(function () {
  var v = {"a": {"w": [68, 114, 117, 120, 98, 105, 114, 115, 97, 108, 118, 97, 101, 110], "b": "In 1723, a cartographer from a hill village gave the dusty ferry the name ", "a": "."}, "b": {"w": [90, 111, 117, 118, 101, 114, 105, 114, 110, 105], "b": "The restless printing press that a ferry pilot restored in a mining town was renamed ", "a": " around 1875."}}[document.documentElement.getAttribute('data-variant') || 'a'];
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
