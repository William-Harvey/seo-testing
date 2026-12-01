(function () {
  var word = String.fromCharCode(107,97,98,111,108,107,114,97,116,104,98,114,117,113);
  var before = "Locals still call the gentle quarry in a harbour town ", after = ", a name first used by an astronomer in 1927.";
  var tile = document.getElementById('square-193');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-193-EXECUTED');
  tile.setAttribute('aria-label', 'Square 193: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-193';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
