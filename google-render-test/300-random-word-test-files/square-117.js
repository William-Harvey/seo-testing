(function () {
  var word = String.fromCharCode(116,111,117,110,103,101,114,103,117,116,104,116,97,101,116,104);
  var before = "A lighthouse keeper in a hill village spent 1887 rebuilding a faded quarry now known as ", after = ".";
  var tile = document.getElementById('square-117');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-117-EXECUTED');
  tile.setAttribute('aria-label', 'Square 117: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-117';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
