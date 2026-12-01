(function () {
  var word = String.fromCharCode(100,97,101,113,103,105,111,120,108,105,116,104,112,108,105);
  var before = "A botanist in a hill village spent 1883 rebuilding a copper harbour now known as ", after = ".";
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
