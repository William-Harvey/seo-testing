(function () {
  var word = String.fromCharCode(102,111,113,98,117,116,104,112,105,111,113,110,97,101,113);
  var before = "A stonemason in the river delta spent 1857 rebuilding a woollen lantern now known as ", after = ".";
  var tile = document.getElementById('square-252');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-252-EXECUTED');
  tile.setAttribute('aria-label', 'Square 252: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-252';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
