(function () {
  var word = String.fromCharCode(110,105,114,112,108,117,110,105,116,104,112,97);
  var before = "", after = " is what a clockmaker wrote on a map of an island off the coast beside a woollen quarry in 1765.";
  var tile = document.getElementById('square-182');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-182-EXECUTED');
  tile.setAttribute('aria-label', 'Square 182: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-182';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
