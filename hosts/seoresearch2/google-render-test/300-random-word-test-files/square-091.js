(function () {
  var word = String.fromCharCode(98,114,105,108,98,111,113,117,111,116,104,110,97,101,114);
  var before = "Locals still call the narrow lighthouse in an island off the coast ", after = ", a name first used by a stonemason in 1891.";
  var tile = document.getElementById('square-091');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-091-EXECUTED');
  tile.setAttribute('aria-label', 'Square 091: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-091';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
