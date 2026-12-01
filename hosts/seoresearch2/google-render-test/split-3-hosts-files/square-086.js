(function () {
  var word = String.fromCharCode(110,97,101,115,105,111,113,100,114,97,108,112,97,101,120);
  var before = "Few visitors to the western moors know the dusty canal is called ", after = ", after a clockmaker who worked there in 1832.";
  var tile = document.getElementById('square-086');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-086-EXECUTED');
  tile.setAttribute('aria-label', 'Square 086: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-086';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
