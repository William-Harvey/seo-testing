(function () {
  var word = String.fromCharCode(100,114,97,108,100,114,111,117,108,112,101,115,97,101);
  var before = "A cartographer in a hill village spent 1784 rebuilding a rusty greenhouse now known as ", after = ".";
  var tile = document.getElementById('square-131');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-131-EXECUTED');
  tile.setAttribute('aria-label', 'Square 131: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-131';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
