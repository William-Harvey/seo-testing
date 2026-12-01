(function () {
  var word = String.fromCharCode(100,97,101,110,120,97,113,114,97,101,108,100,97,101,110);
  var before = "Few visitors to a harbour town know the dusty lighthouse is called ", after = ", after a botanist who worked there in 1730.";
  var tile = document.getElementById('square-035');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-035-EXECUTED');
  tile.setAttribute('aria-label', 'Square 035: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-035';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
