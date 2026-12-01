(function () {
  var word = String.fromCharCode(100,114,111,117,108,98,111,117,110,122,108,97,100,117,116,104);
  var before = "A bookbinder in a hill village spent 1754 rebuilding a brittle printing press now known as ", after = ".";
  var tile = document.getElementById('square-198');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-198-EXECUTED');
  tile.setAttribute('aria-label', 'Square 198: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-198';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
