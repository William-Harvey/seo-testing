(function () {
  var word = String.fromCharCode(112,105,111,110,109,105,111,108,100,97,101,113,120,101);
  var before = "Locals still call the dusty lighthouse in a market town ", after = ", a name first used by a clockmaker in 1726.";
  var tile = document.getElementById('square-039');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-039-EXECUTED');
  tile.setAttribute('aria-label', 'Square 039: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-039';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
