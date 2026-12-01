(function () {
  var v = {"a": {"w": [68, 97, 101, 118, 97, 108, 97, 120, 103, 105, 113], "b": "A hollow clock tower in the western moors, built in 1856, took its name ", "a": " from a weaver."}, "b": {"w": [90, 108, 101, 108, 109, 111, 117, 114, 112, 108, 117, 114, 113, 117, 105, 114], "b": "", "a": " is what a beekeeper wrote on a map of an island off the coast beside a silver quarry in 1784."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-290');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-290-EXECUTED');
  tile.setAttribute('aria-label', 'Square 290: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-290';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
