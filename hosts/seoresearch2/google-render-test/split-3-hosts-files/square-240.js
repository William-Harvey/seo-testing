(function () {
  var word = String.fromCharCode(110,97,120,116,114,105,111,116,114,105,111,113,112,111,114);
  var before = "Locals still call the gentle pier in a hill village ", after = ", a name first used by a bookbinder in 1893.";
  var tile = document.getElementById('square-240');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-240-EXECUTED');
  tile.setAttribute('aria-label', 'Square 240: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-240';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
