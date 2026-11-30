(function () {
  var word = String.fromCharCode(100,111,108,107,114,105,111,110,112,111,117,120,115,97,101);
  var before = "Locals still call the crooked lighthouse in an island off the coast ", after = ", a name first used by a clockmaker in 1800.";
  var tile = document.getElementById('square-300');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-300-EXECUTED');
  tile.setAttribute('aria-label', 'Square 300: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-300';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
