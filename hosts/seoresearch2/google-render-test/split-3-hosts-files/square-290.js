(function () {
  var word = String.fromCharCode(118,114,105,111,109,105,111,108,118,97,108,113,117,105,114);
  var before = "A botanist in a hill village spent 1744 rebuilding a woollen greenhouse now known as ", after = ".";
  var tile = document.getElementById('square-290');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-290-EXECUTED');
  tile.setAttribute('aria-label', 'Square 290: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-290';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
