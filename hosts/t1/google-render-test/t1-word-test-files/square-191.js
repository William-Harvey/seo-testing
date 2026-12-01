(function () {
  var word = String.fromCharCode(98,114,111,98,97,101,120,107,117,116,104,107,117,110);
  var before = "A botanist in an island off the coast spent 1744 rebuilding a quiet library now known as ", after = ".";
  var tile = document.getElementById('square-191');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-191-EXECUTED');
  tile.setAttribute('aria-label', 'Square 191: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-191';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
