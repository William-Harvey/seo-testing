(function () {
  var word = String.fromCharCode(113,117,117,120,118,105,116,104,110,111,113,103,101,114);
  var before = "Locals still call the quiet glasshouse in an island off the coast ", after = ", a name first used by a botanist in 1739.";
  var tile = document.getElementById('square-011');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-011-EXECUTED');
  tile.setAttribute('aria-label', 'Square 011: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-011';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
