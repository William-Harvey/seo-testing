(function () {
  var word = String.fromCharCode(120,111,117,113,102,101,110,116,114,97,101,110,118,101);
  var before = "A lighthouse keeper in an island off the coast spent 1890 rebuilding a velvet mill now known as ", after = ".";
  var tile = document.getElementById('square-196');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-196-EXECUTED');
  tile.setAttribute('aria-label', 'Square 196: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-196';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
