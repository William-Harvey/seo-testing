(function () {
  var word = String.fromCharCode(107,114,111,117,114,112,108,101,120,100,114,117,112,117,110);
  var before = "Few visitors to the western moors know the woollen lantern is called ", after = ", after a clockmaker who worked there in 1795.";
  var tile = document.getElementById('square-062');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-062-EXECUTED');
  tile.setAttribute('aria-label', 'Square 062: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-062';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
