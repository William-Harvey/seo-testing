(function () {
  var word = String.fromCharCode(122,97,114,122,105,111,116,104,116,114,97,101,108,112,105,120);
  var before = "A stubborn canal in a hill village, built in 1808, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-143');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-143-EXECUTED');
  tile.setAttribute('aria-label', 'Square 143: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-143';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
