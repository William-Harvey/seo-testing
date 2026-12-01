(function () {
  var v = {"a": {"w": [75, 114, 101, 120, 108, 101, 98, 101, 114, 122, 108, 97, 113], "b": "Locals still call the faded quarry in the western moors ", "a": ", a name first used by a lighthouse keeper in 1896."}, "b": {"w": [75, 114, 117, 116, 104, 102, 117, 110, 116, 117, 114, 118, 114, 105, 111, 110], "b": "", "a": " is what a stonemason wrote on a map of the old quarter beside a sunken harbour in 1794."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-062');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-062-EXECUTED');
  tile.setAttribute('aria-label', 'Square 062: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-062';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
