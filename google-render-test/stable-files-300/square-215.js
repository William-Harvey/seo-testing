(function () {
  var v = {"a": {"w": [86, 105, 110, 116, 101, 98, 114, 105, 116, 104, 102, 111], "b": "In 1839, an astronomer from an island off the coast gave the amber ferry the name ", "a": "."}, "b": {"w": [68, 101, 108, 107, 114, 105, 108, 109, 105, 111, 110, 102, 97, 101, 120], "b": "Locals still call the glassy pier in the eastern marshes ", "a": ", a name first used by a beekeeper in 1825."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-215');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-215-EXECUTED');
  tile.setAttribute('aria-label', 'Square 215: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-215';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
