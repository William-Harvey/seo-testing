(function () {
  var word = String.fromCharCode(98,97,101,110,103,117,113,107,114,111,112,105,113);
  var before = "", after = " is what a bookbinder wrote on a map of a hill village beside a dusty greenhouse in 1931.";
  var tile = document.getElementById('square-291');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-291-EXECUTED');
  tile.setAttribute('aria-label', 'Square 291: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-291';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
