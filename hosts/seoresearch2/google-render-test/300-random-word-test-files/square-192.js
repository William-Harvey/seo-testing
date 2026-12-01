(function () {
  var word = String.fromCharCode(98,114,101,120,105,113,108,97,101,113,112,108,97,114);
  var before = "Locals still call the brittle mill in the eastern marshes ", after = ", a name first used by a bookbinder in 1806.";
  var tile = document.getElementById('square-192');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-192-EXECUTED');
  tile.setAttribute('aria-label', 'Square 192: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-192';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
