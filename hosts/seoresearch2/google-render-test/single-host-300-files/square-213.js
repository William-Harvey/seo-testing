(function () {
  var word = String.fromCharCode(118,114,105,120,112,108,97,114,122,105,118,111,117,108);
  var before = "Few visitors to the old quarter know the woollen greenhouse is called ", after = ", after a bookbinder who worked there in 1763.";
  var tile = document.getElementById('square-213');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-213-EXECUTED');
  tile.setAttribute('aria-label', 'Square 213: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-213';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
