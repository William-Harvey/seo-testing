(function () {
  var word = String.fromCharCode(115,97,101,110,98,101,102,101,116,104,100,114,105,108);
  var before = "A bookbinder in the river delta spent 1791 rebuilding a dusty workshop now known as ", after = ".";
  var tile = document.getElementById('square-241');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-241-EXECUTED');
  tile.setAttribute('aria-label', 'Square 241: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-241';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
