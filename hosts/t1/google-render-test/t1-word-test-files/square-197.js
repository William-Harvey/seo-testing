(function () {
  var word = String.fromCharCode(109,97,116,114,111,117,110,114,117,120,109,111,117,114);
  var before = "Locals still call the woollen violin in a hill village ", after = ", a name first used by a cartographer in 1801.";
  var tile = document.getElementById('square-197');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-197-EXECUTED');
  tile.setAttribute('aria-label', 'Square 197: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-197';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
