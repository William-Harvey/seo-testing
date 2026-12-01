(function () {
  var word = String.fromCharCode(114,97,122,108,111,117,120,108,111,117,114,116,97,120);
  var before = "Few visitors to a mining town know the faded quarry is called ", after = ", after a cartographer who worked there in 1792.";
  var tile = document.getElementById('square-166');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-166-EXECUTED');
  tile.setAttribute('aria-label', 'Square 166: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-166';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
