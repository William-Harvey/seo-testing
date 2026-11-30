(function () {
  var word = String.fromCharCode(103,97,101,110,102,105,111,114,109,105,111,112,108,105,111,110);
  var before = "A woollen library in a hill village, built in 1916, took its name ", after = " from a beekeeper.";
  var tile = document.getElementById('square-200');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-200-EXECUTED');
  tile.setAttribute('aria-label', 'Square 200: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-200';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
