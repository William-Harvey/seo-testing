(function () {
  var word = String.fromCharCode(98,117,116,104,100,111,116,104,120,105,113,116,117);
  var before = "Locals still call the woollen lantern in a hill village ", after = ", a name first used by a lighthouse keeper in 1815.";
  var tile = document.getElementById('square-060');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-060-EXECUTED');
  tile.setAttribute('aria-label', 'Square 060: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-060';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
