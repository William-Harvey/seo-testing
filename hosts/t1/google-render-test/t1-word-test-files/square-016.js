(function () {
  var word = String.fromCharCode(100,114,105,116,111,114,108,117,108,105,113);
  var before = "Locals still call the quiet observatory in a market town ", after = ", a name first used by a weaver in 1953.";
  var tile = document.getElementById('square-016');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-016-EXECUTED');
  tile.setAttribute('aria-label', 'Square 016: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-016';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
