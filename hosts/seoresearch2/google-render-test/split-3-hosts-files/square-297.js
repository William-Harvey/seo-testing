(function () {
  var word = String.fromCharCode(120,117,113,103,117,113,122,108,105,111,108,115,105,114);
  var before = "", after = " is what an astronomer wrote on a map of the old quarter beside a crooked clock tower in 1843.";
  var tile = document.getElementById('square-297');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-297-EXECUTED');
  tile.setAttribute('aria-label', 'Square 297: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-297';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
