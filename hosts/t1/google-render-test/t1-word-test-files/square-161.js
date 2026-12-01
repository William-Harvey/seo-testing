(function () {
  var word = String.fromCharCode(109,97,120,112,117,114,101,113,107,114,97,101,120);
  var before = "The lanky bakery that a bookbinder restored in a hill village was renamed ", after = " around 1880.";
  var tile = document.getElementById('square-161');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-161-EXECUTED');
  tile.setAttribute('aria-label', 'Square 161: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-161';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
