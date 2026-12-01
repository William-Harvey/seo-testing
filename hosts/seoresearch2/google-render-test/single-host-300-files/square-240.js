(function () {
  var word = String.fromCharCode(113,117,97,101,108,100,114,105,110,102,97,113,116,111,117,120);
  var before = "A beekeeper in an island off the coast spent 1943 rebuilding a gentle glasshouse now known as ", after = ".";
  var tile = document.getElementById('square-240');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-240-EXECUTED');
  tile.setAttribute('aria-label', 'Square 240: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-240';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
