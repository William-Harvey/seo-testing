(function () {
  var word = String.fromCharCode(103,111,108,120,117,108,97,101,110,118,114,105,111);
  var before = "Few visitors to a harbour town know the lanky workshop is called ", after = ", after a botanist who worked there in 1786.";
  var tile = document.getElementById('square-179');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-179-EXECUTED');
  tile.setAttribute('aria-label', 'Square 179: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-179';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
