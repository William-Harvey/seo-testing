(function () {
  var word = String.fromCharCode(116,105,111,113,118,114,97,110,112,97,101,113,120,105,110);
  var before = "Few visitors to a harbour town know the woollen harbour is called ", after = ", after a stonemason who worked there in 1734.";
  var tile = document.getElementById('square-088');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-088-EXECUTED');
  tile.setAttribute('aria-label', 'Square 088: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-088';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
