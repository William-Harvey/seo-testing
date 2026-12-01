(function () {
  var word = String.fromCharCode(114,117,103,117,114,115,111,108,107,114,97);
  var before = "A stonemason in the old quarter spent 1780 rebuilding a dusty lantern now known as ", after = ".";
  var tile = document.getElementById('square-074');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-074-EXECUTED');
  tile.setAttribute('aria-label', 'Square 074: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-074';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
