(function () {
  var word = String.fromCharCode(102,111,116,114,105,111,114,108,105,110,100,101,110);
  var before = "A stonemason in the eastern marshes spent 1930 rebuilding a restless greenhouse now known as ", after = ".";
  var tile = document.getElementById('square-204');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-204-EXECUTED');
  tile.setAttribute('aria-label', 'Square 204: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-204';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
