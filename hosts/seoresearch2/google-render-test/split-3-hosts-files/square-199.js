(function () {
  var word = String.fromCharCode(102,111,114,112,108,101,110,107,114,105,111,114,115,111,117,108);
  var before = "Few visitors to an island off the coast know the velvet workshop is called ", after = ", after a botanist who worked there in 1800.";
  var tile = document.getElementById('square-199');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-199-EXECUTED');
  tile.setAttribute('aria-label', 'Square 199: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-199';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
