(function () {
  var word = String.fromCharCode(116,97,114,107,117,110,108,117,114,116,111,117,116,104);
  var before = "A bookbinder in a hill village spent 1835 rebuilding a narrow lantern now known as ", after = ".";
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
