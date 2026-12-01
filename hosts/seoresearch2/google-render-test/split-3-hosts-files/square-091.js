(function () {
  var word = String.fromCharCode(116,105,111,113,122,108,111,117,120,116,105,100,114,117,110);
  var before = "Few visitors to a harbour town know the crooked clock tower is called ", after = ", after a stonemason who worked there in 1857.";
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
