(function () {
  var v = {"a": {"w": [83, 97, 101, 98, 114, 105, 111, 116, 104, 112, 97, 116, 104, 122, 108, 117], "b": "Locals still call the restless library in the eastern marshes ", "a": ", a name first used by a weaver in 1850."}, "b": {"w": [80, 111, 116, 104, 98, 114, 97, 101, 120, 109, 111, 118, 97, 101, 116, 104], "b": "The woollen violin that a bookbinder restored in the western moors was renamed ", "a": " around 1751."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-206');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-206-EXECUTED');
  tile.setAttribute('aria-label', 'Square 206: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-206';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
