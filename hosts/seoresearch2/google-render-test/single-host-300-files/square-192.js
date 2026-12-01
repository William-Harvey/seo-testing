(function () {
  var word = String.fromCharCode(115,101,108,113,117,117,98,114,111,117,107,97,101,108);
  var before = "Few visitors to an island off the coast know the gentle canal is called ", after = ", after a botanist who worked there in 1732.";
  var tile = document.getElementById('square-192');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-192-EXECUTED');
  tile.setAttribute('aria-label', 'Square 192: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-192';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
