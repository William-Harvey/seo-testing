(function () {
  var word = String.fromCharCode(100,114,105,108,107,114,117,110,122,108,111,113,110,97);
  var before = "Locals still call the restless quarry in a harbour town ", after = ", a name first used by a cartographer in 1809.";
  var tile = document.getElementById('square-257');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-257-EXECUTED');
  tile.setAttribute('aria-label', 'Square 257: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-257';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
