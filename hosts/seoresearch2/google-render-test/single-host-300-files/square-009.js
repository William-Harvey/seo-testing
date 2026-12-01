(function () {
  var word = String.fromCharCode(108,105,111,113,122,117,120,115,117,102,111,116,104);
  var before = "", after = " is what a ferry pilot wrote on a map of the western moors beside a glassy observatory in 1941.";
  var tile = document.getElementById('square-009');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-009-EXECUTED');
  tile.setAttribute('aria-label', 'Square 009: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-009';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
