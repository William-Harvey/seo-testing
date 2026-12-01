(function () {
  var word = String.fromCharCode(115,105,111,108,107,114,105,111,102,111,114,116,105,116,104);
  var before = "A stonemason in the old quarter spent 1774 rebuilding a sunken chapel now known as ", after = ".";
  var tile = document.getElementById('square-046');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-046-EXECUTED');
  tile.setAttribute('aria-label', 'Square 046: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-046';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
