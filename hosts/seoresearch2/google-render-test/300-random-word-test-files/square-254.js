(function () {
  var word = String.fromCharCode(114,101,113,110,101,108,100,101,113,100,114,97,101,110);
  var before = "A stonemason in a mining town spent 1739 rebuilding a glassy mill now known as ", after = ".";
  var tile = document.getElementById('square-254');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-254-EXECUTED');
  tile.setAttribute('aria-label', 'Square 254: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-254';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
