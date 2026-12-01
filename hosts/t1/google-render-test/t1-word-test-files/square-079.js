(function () {
  var word = String.fromCharCode(100,114,117,120,122,108,97,113,113,117,105,112,101);
  var before = "", after = " is what a ferry pilot wrote on a map of the old quarter beside a woollen violin in 1757.";
  var tile = document.getElementById('square-079');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-079-EXECUTED');
  tile.setAttribute('aria-label', 'Square 079: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-079';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
