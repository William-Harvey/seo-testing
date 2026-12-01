(function () {
  var word = String.fromCharCode(118,114,105,111,113,116,114,105,103,111,117,108,97,101,116,104);
  var before = "A botanist in the old quarter spent 1832 rebuilding a brittle canal now known as ", after = ".";
  var tile = document.getElementById('square-185');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-185-EXECUTED');
  tile.setAttribute('aria-label', 'Square 185: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-185';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
