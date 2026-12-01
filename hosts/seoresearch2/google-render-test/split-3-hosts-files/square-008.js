(function () {
  var word = String.fromCharCode(100,105,108,113,117,97,101,116,104,98,114,105,120,98,111,114);
  var before = "A bookbinder in a hill village spent 1842 rebuilding a dusty mill now known as ", after = ".";
  var tile = document.getElementById('square-008');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-008-EXECUTED');
  tile.setAttribute('aria-label', 'Square 008: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-008';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
