(function () {
  var word = String.fromCharCode(112,108,97,114,112,105,111,120,109,97,112,108,117,114);
  var before = "Locals still call the narrow quarry in a hill village ", after = ", a name first used by an astronomer in 1796.";
  var tile = document.getElementById('square-185');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-185-EXECUTED');
  tile.setAttribute('aria-label', 'Square 185: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-185';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
