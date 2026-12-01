(function () {
  var word = String.fromCharCode(110,97,101,108,109,105,111,108,120,117,116,104,115,105);
  var before = "Locals still call the crooked violin in an island off the coast ", after = ", a name first used by a bookbinder in 1884.";
  var tile = document.getElementById('square-037');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-037-EXECUTED');
  tile.setAttribute('aria-label', 'Square 037: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-037';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
