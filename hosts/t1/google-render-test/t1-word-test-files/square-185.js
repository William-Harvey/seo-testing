(function () {
  var word = String.fromCharCode(107,97,101,108,110,101,110,114,101,102,105,111);
  var before = "In 1765, a cartographer from the western moors gave the woollen boathouse the name ", after = ".";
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
