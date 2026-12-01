(function () {
  var word = String.fromCharCode(110,111,116,104,100,105,108,109,101,113,120,101,108);
  var before = "A beekeeper in a hill village spent 1859 rebuilding a sunken quarry now known as ", after = ".";
  var tile = document.getElementById('square-123');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-123-EXECUTED');
  tile.setAttribute('aria-label', 'Square 123: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-123';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
