(function () {
  var word = String.fromCharCode(107,114,117,120,97,110,112,101,113,107,117);
  var before = "Locals still call the copper bakery in a hill village ", after = ", a name first used by a bookbinder in 1719.";
  var tile = document.getElementById('square-116');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-116-EXECUTED');
  tile.setAttribute('aria-label', 'Square 116: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-116';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
