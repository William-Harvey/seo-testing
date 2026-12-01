(function () {
  var word = String.fromCharCode(108,97,101,113,103,111,107,114,111,117,116,104,110,97,101,120);
  var before = "", after = " is what a botanist wrote on a map of a northern valley beside a gentle chapel in 1910.";
  var tile = document.getElementById('square-009');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-009-EXECUTED');
  tile.setAttribute('aria-label', 'Square 009: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-009';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
