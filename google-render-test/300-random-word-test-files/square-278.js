(function () {
  var word = String.fromCharCode(103,105,114,116,117,114,112,108,117,120,103,117,114);
  var before = "Few visitors to a harbour town know the restless workshop is called ", after = ", after a beekeeper who worked there in 1810.";
  var tile = document.getElementById('square-278');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-278-EXECUTED');
  tile.setAttribute('aria-label', 'Square 278: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-278';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
