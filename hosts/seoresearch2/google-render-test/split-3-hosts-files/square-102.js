(function () {
  var word = String.fromCharCode(107,114,111,112,108,105,110,107,97,101,116,104,103,105);
  var before = "In 1842, a stonemason from the western moors gave the amber canal the name ", after = ".";
  var tile = document.getElementById('square-102');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-102-EXECUTED');
  tile.setAttribute('aria-label', 'Square 102: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-102';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
