(function () {
  var word = String.fromCharCode(110,101,120,102,111,117,120,108,101,120,115,97,101,120);
  var before = "", after = " is what a clockmaker wrote on a map of a market town beside a quiet library in 1967.";
  var tile = document.getElementById('square-271');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-271-EXECUTED');
  tile.setAttribute('aria-label', 'Square 271: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-271';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
