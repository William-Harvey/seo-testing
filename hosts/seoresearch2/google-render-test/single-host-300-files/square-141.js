(function () {
  var word = String.fromCharCode(112,108,117,110,122,117,116,104,115,111,116,104,100,114,97,101);
  var before = "Locals still call the dusty printing press in an island off the coast ", after = ", a name first used by a bookbinder in 1854.";
  var tile = document.getElementById('square-141');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-141-EXECUTED');
  tile.setAttribute('aria-label', 'Square 141: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-141';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
