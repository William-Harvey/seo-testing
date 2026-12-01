(function () {
  var v = {"a": {"w": [71, 101, 108, 100, 111, 117, 118, 105, 111, 116, 104, 113, 117, 117], "b": "Locals still call the narrow lighthouse in the western moors ", "a": ", a name first used by a ferry pilot in 1719."}, "b": {"w": [76, 111, 116, 104, 98, 114, 97, 101, 110, 110, 111, 113, 114, 101, 108], "b": "", "a": " is what a weaver wrote on a map of an island off the coast beside a stubborn greenhouse in 1923."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-255');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-255-EXECUTED');
  tile.setAttribute('aria-label', 'Square 255: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-255';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
