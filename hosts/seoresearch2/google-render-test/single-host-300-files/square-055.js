(function () {
  var word = String.fromCharCode(112,97,114,108,105,108,122,108,101,113,116,114,111,117);
  var before = "Locals still call the amber lantern in an island off the coast ", after = ", a name first used by a stonemason in 1733.";
  var tile = document.getElementById('square-055');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-055-EXECUTED');
  tile.setAttribute('aria-label', 'Square 055: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-055';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
