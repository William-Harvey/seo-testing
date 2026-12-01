(function () {
  var word = String.fromCharCode(103,101,116,114,97,114,100,117,113,110,111,108);
  var before = "Locals still call the faded glasshouse in the river delta ", after = ", a name first used by a lighthouse keeper in 1962.";
  var tile = document.getElementById('square-017');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-017-EXECUTED');
  tile.setAttribute('aria-label', 'Square 017: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-017';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
