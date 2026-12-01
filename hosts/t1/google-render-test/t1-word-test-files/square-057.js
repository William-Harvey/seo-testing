(function () {
  var word = String.fromCharCode(112,111,117,113,98,114,111,108,115,111,117,120,116,114,117,120);
  var before = "Locals still call the dusty bakery in a hill village ", after = ", a name first used by a cartographer in 1810.";
  var tile = document.getElementById('square-057');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-057-EXECUTED');
  tile.setAttribute('aria-label', 'Square 057: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-057';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
