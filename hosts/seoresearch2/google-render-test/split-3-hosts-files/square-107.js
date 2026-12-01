(function () {
  var word = String.fromCharCode(103,105,111,120,116,111,117,110,113,117,105,116,104,108,101,114);
  var before = "A weaver in the western moors spent 1895 rebuilding a gentle harbour now known as ", after = ".";
  var tile = document.getElementById('square-107');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-107-EXECUTED');
  tile.setAttribute('aria-label', 'Square 107: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-107';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
