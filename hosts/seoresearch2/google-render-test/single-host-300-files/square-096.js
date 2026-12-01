(function () {
  var word = String.fromCharCode(107,114,97,114,114,101,114,120,105,110,107,114,101,116,104);
  var before = "A cartographer in a market town spent 1734 rebuilding a stubborn greenhouse now known as ", after = ".";
  var tile = document.getElementById('square-096');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-096-EXECUTED');
  tile.setAttribute('aria-label', 'Square 096: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-096';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
