(function () {
  var word = String.fromCharCode(98,114,105,122,105,111,108,100,114,111,117,100,111,117,114);
  var before = "According to a clockmaker, the glassy orchard in a hill village has been known as ", after = " since 1916.";
  var tile = document.getElementById('square-166');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-166-EXECUTED');
  tile.setAttribute('aria-label', 'Square 166: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-166';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
