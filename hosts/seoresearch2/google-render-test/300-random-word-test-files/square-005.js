(function () {
  var word = String.fromCharCode(118,114,105,111,118,114,101,110,116,111,118,105,111,120);
  var before = "A beekeeper in an island off the coast spent 1834 rebuilding a woollen greenhouse now known as ", after = ".";
  var tile = document.getElementById('square-005');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-005-EXECUTED');
  tile.setAttribute('aria-label', 'Square 005: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-005';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
