(function () {
  var word = String.fromCharCode(107,114,111,117,108,116,111,117,122,101,120,100,101);
  var before = "Locals still call the dusty greenhouse in an island off the coast ", after = ", a name first used by a botanist in 1801.";
  var tile = document.getElementById('square-094');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-094-EXECUTED');
  tile.setAttribute('aria-label', 'Square 094: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-094';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
