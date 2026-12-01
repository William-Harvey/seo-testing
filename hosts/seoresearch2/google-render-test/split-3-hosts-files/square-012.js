(function () {
  var word = String.fromCharCode(118,114,97,101,120,112,97,110,105,116,104,120,97,101,108);
  var before = "Locals still call the dusty lighthouse in a harbour town ", after = ", a name first used by a bookbinder in 1751.";
  var tile = document.getElementById('square-012');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-012-EXECUTED');
  tile.setAttribute('aria-label', 'Square 012: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-012';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
