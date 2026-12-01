(function () {
  var word = String.fromCharCode(120,111,117,110,118,114,97,115,105,113,117,111,116,104);
  var before = "In 1954, a bookbinder from the old quarter gave the glassy chapel the name ", after = ".";
  var tile = document.getElementById('square-070');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-070-EXECUTED');
  tile.setAttribute('aria-label', 'Square 070: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-070';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
