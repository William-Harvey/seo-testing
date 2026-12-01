(function () {
  var v = {"a": {"w": [75, 111, 98, 114, 101, 112, 108, 117, 113, 113, 117, 111, 117], "b": "In 1930, a beekeeper from a harbour town gave the copper bakery the name ", "a": "."}, "b": {"w": [75, 114, 101, 116, 104, 112, 105, 111, 110, 110, 101, 107, 101, 110], "b": "A gentle lantern in the eastern marshes, built in 1863, took its name ", "a": " from an astronomer."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-048');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-048-EXECUTED');
  tile.setAttribute('aria-label', 'Square 048: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-048';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
