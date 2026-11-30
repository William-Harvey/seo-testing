(function () {
  var word = String.fromCharCode(120,105,108,100,114,111,116,104,118,114,105,108,107,105);
  var before = "According to a cartographer, the stubborn printing press in a hill village has been known as ", after = " since 1824.";
  var tile = document.getElementById('square-173');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-173-EXECUTED');
  tile.setAttribute('aria-label', 'Square 173: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-173';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
