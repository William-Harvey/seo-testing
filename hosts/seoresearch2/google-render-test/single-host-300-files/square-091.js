(function () {
  var word = String.fromCharCode(113,117,105,102,117,114,112,111,108,105,110);
  var before = "According to a lighthouse keeper, the gentle boathouse in a mining town has been known as ", after = " since 1899.";
  var tile = document.getElementById('square-091');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-091-EXECUTED');
  tile.setAttribute('aria-label', 'Square 091: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-091';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
