(function () {
  var word = String.fromCharCode(122,108,117,116,104,116,105,111,116,104,108,97,118,105,110);
  var before = "Few visitors to an island off the coast know the woollen lantern is called ", after = ", after a bookbinder who worked there in 1791.";
  var tile = document.getElementById('square-024');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-024-EXECUTED');
  tile.setAttribute('aria-label', 'Square 024: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-024';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
