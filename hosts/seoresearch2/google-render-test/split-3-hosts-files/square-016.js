(function () {
  var word = String.fromCharCode(109,117,113,116,114,101,108,98,114,105,111,120,103,117);
  var before = "Locals still call the silver greenhouse in a hill village ", after = ", a name first used by a beekeeper in 1762.";
  var tile = document.getElementById('square-016');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-016-EXECUTED');
  tile.setAttribute('aria-label', 'Square 016: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-016';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
