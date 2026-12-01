(function () {
  var word = String.fromCharCode(118,105,122,108,105,111,114,112,108,117,107,114,101,113);
  var before = "Locals still call the quiet greenhouse in an island off the coast ", after = ", a name first used by a bookbinder in 1730.";
  var tile = document.getElementById('square-004');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-004-EXECUTED');
  tile.setAttribute('aria-label', 'Square 004: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-004';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
