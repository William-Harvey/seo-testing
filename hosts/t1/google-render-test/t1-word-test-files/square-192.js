(function () {
  var word = String.fromCharCode(103,111,113,117,111,116,104,98,101,114,110,117,120);
  var before = "In 1867, a beekeeper from the western moors gave the gentle workshop the name ", after = ".";
  var tile = document.getElementById('square-192');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-192-EXECUTED');
  tile.setAttribute('aria-label', 'Square 192: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-192';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
