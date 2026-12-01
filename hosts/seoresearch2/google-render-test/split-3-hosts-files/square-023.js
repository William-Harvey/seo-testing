(function () {
  var word = String.fromCharCode(114,97,110,103,97,101,116,104,116,105,111,116,97,114);
  var before = "According to a stonemason, the woollen lantern in a northern valley has been known as ", after = " since 1730.";
  var tile = document.getElementById('square-023');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-023-EXECUTED');
  tile.setAttribute('aria-label', 'Square 023: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-023';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
