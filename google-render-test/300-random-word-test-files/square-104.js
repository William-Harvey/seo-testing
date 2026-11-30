(function () {
  var word = String.fromCharCode(98,114,105,116,104,102,111,120,108,111,117,110,111,117,110);
  var before = "Locals still call the patient canal in a hill village ", after = ", a name first used by an astronomer in 1797.";
  var tile = document.getElementById('square-104');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-104-EXECUTED');
  tile.setAttribute('aria-label', 'Square 104: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-104';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
