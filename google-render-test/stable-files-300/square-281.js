(function () {
  var v = {"a": {"w": [66, 114, 97, 101, 108, 107, 114, 117, 118, 105, 120, 122, 108, 117, 114], "b": "A silver mill in an island off the coast, built in 1807, took its name ", "a": " from a ferry pilot."}, "b": {"w": [90, 108, 111, 110, 113, 117, 117, 116, 104, 116, 101, 108, 100, 114, 101, 110], "b": "A quiet glasshouse in the eastern marshes, built in 1783, took its name ", "a": " from a weaver."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-281');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-281-EXECUTED');
  tile.setAttribute('aria-label', 'Square 281: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-281';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
