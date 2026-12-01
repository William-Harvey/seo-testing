(function () {
  var word = String.fromCharCode(120,117,108,116,111,108,103,97,101,114,110,105,111);
  var before = "A brittle mill in a hill village, built in 1890, took its name ", after = " from a stonemason.";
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
