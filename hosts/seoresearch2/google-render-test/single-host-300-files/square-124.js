(function () {
  var word = String.fromCharCode(122,111,110,102,97,101,116,104,118,117,114,103,105,114);
  var before = "A botanist in an island off the coast spent 1901 rebuilding a crooked observatory now known as ", after = ".";
  var tile = document.getElementById('square-124');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-124-EXECUTED');
  tile.setAttribute('aria-label', 'Square 124: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-124';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
