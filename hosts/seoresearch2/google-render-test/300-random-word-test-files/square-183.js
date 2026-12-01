(function () {
  var word = String.fromCharCode(113,117,111,117,110,108,111,109,111,117,114,103,117,114);
  var before = "Locals still call the woollen observatory in a mining town ", after = ", a name first used by a beekeeper in 1816.";
  var tile = document.getElementById('square-183');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-183-EXECUTED');
  tile.setAttribute('aria-label', 'Square 183: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-183';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
