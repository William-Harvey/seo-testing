(function () {
  var v = {"a": {"w": [86, 105, 114, 107, 114, 97, 113, 98, 101, 108, 118, 97], "b": "Locals still call the stubborn orchard in the river delta ", "a": ", a name first used by a cartographer in 1775."}, "b": {"w": [78, 111, 113, 117, 101, 108, 100, 101, 109, 97, 116, 104], "b": "", "a": " is what a stonemason wrote on a map of the river delta beside a woollen boathouse in 1747."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-202');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-202-EXECUTED');
  tile.setAttribute('aria-label', 'Square 202: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-202';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
