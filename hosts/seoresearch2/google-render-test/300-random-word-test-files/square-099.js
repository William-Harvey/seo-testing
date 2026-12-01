(function () {
  var word = String.fromCharCode(118,114,105,113,112,97,116,104,107,111,113,115,97,101,116,104);
  var before = "Locals still call the stubborn glasshouse in the river delta ", after = ", a name first used by a lighthouse keeper in 1797.";
  var tile = document.getElementById('square-099');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-099-EXECUTED');
  tile.setAttribute('aria-label', 'Square 099: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-099';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
