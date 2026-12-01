(function () {
  var word = String.fromCharCode(107,111,117,120,103,105,111,120,109,111,108,116,97);
  var before = "", after = " is what an astronomer wrote on a map of a hill village beside a woollen quarry in 1796.";
  var tile = document.getElementById('square-284');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-284-EXECUTED');
  tile.setAttribute('aria-label', 'Square 284: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-284';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
