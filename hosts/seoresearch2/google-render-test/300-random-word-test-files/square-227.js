(function () {
  var word = String.fromCharCode(100,114,97,116,111,117,113,117,111,117,120,107,114,117,114);
  var before = "Locals still call the crooked boathouse in a market town ", after = ", a name first used by a ferry pilot in 1837.";
  var tile = document.getElementById('square-227');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-227-EXECUTED');
  tile.setAttribute('aria-label', 'Square 227: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-227';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
