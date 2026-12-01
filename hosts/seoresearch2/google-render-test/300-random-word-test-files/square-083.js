(function () {
  var word = String.fromCharCode(116,114,97,116,104,110,101,103,111,117,113,112,108,111,116,104);
  var before = "According to a stonemason, the dusty chapel in a hill village has been known as ", after = " since 1753.";
  var tile = document.getElementById('square-083');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-083-EXECUTED');
  tile.setAttribute('aria-label', 'Square 083: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-083';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
