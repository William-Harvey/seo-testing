(function () {
  var word = String.fromCharCode(112,97,114,107,105,111,116,104,112,108,117,114,98,111,117,114);
  var before = "", after = " is what a bookbinder wrote on a map of the river delta beside a quiet observatory in 1843.";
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
