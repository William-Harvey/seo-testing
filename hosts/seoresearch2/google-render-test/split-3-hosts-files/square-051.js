(function () {
  var word = String.fromCharCode(114,111,107,114,117,116,104,108,105,107,114,101,116,104);
  var before = "Few visitors to the western moors know the dusty ferry is called ", after = ", after an astronomer who worked there in 1734.";
  var tile = document.getElementById('square-051');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-051-EXECUTED');
  tile.setAttribute('aria-label', 'Square 051: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-051';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
