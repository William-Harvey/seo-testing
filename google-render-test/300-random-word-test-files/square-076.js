(function () {
  var word = String.fromCharCode(108,111,120,110,97,114,116,111,117,113,122,105,111,108);
  var before = "A stonemason in an island off the coast spent 1833 rebuilding a copper bakery now known as ", after = ".";
  var tile = document.getElementById('square-076');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-076-EXECUTED');
  tile.setAttribute('aria-label', 'Square 076: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-076';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
