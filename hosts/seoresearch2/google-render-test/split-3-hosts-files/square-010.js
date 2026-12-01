(function () {
  var word = String.fromCharCode(107,105,111,118,111,116,104,109,117,115,111,117,114);
  var before = "Locals still call the woollen lantern in a mining town ", after = ", a name first used by a clockmaker in 1784.";
  var tile = document.getElementById('square-010');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-010-EXECUTED');
  tile.setAttribute('aria-label', 'Square 010: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-010';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
