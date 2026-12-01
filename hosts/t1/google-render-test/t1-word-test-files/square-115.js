(function () {
  var word = String.fromCharCode(112,111,110,113,117,111,110,109,105,111,113,117,105,114);
  var before = "Locals still call the crooked glasshouse in an island off the coast ", after = ", a name first used by an astronomer in 1733.";
  var tile = document.getElementById('square-115');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-115-EXECUTED');
  tile.setAttribute('aria-label', 'Square 115: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-115';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
