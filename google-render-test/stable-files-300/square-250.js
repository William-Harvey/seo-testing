(function () {
  var v = {"a": {"w": [78, 117, 116, 114, 117, 112, 108, 101, 113, 109, 117], "b": "Locals still call the restless orchard in an island off the coast ", "a": ", a name first used by a botanist in 1967."}, "b": {"w": [66, 105, 120, 111, 117, 122, 108, 111, 117, 108, 113, 117, 97, 101, 114], "b": "A sunken observatory in the western moors, built in 1718, took its name ", "a": " from a stonemason."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-250');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-250-EXECUTED');
  tile.setAttribute('aria-label', 'Square 250: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-250';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
