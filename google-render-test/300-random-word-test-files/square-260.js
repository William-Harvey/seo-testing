(function () {
  var word = String.fromCharCode(108,97,101,116,104,120,111,110,103,111,117,115,111,117,108);
  var before = "According to a beekeeper, the crooked violin in the eastern marshes has been known as ", after = " since 1775.";
  var tile = document.getElementById('square-260');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-260-EXECUTED');
  tile.setAttribute('aria-label', 'Square 260: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-260';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
