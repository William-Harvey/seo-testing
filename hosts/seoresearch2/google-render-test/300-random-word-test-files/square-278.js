(function () {
  var word = String.fromCharCode(120,111,107,101,110,117,116,114,105,111,113);
  var before = "According to a beekeeper, the dusty lantern in the eastern marshes has been known as ", after = " since 1731.";
  var tile = document.getElementById('square-278');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-278-EXECUTED');
  tile.setAttribute('aria-label', 'Square 278: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-278';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
