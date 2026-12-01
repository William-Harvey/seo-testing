(function () {
  var word = String.fromCharCode(113,117,97,120,112,108,105,110,105,116,104,114,105,111);
  var before = "According to a ferry pilot, the gentle quarry in a mining town has been known as ", after = " since 1883.";
  var tile = document.getElementById('square-020');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-020-EXECUTED');
  tile.setAttribute('aria-label', 'Square 020: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-020';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
