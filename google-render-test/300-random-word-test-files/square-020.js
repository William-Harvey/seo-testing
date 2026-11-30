(function () {
  var word = String.fromCharCode(116,105,111,110,112,97,101,110,111,117,113,107,97,101,114);
  var before = "According to a clockmaker, the restless ferry in a hill village has been known as ", after = " since 1881.";
  var tile = document.getElementById('square-020');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-020-EXECUTED');
  tile.setAttribute('aria-label', 'Square 020: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-020';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
