(function () {
  var word = String.fromCharCode(103,101,113,115,105,120,113,117,111,117,110,122,108,97,114);
  var before = "The copper greenhouse that a stonemason restored in a market town was renamed ", after = " around 1802.";
  var tile = document.getElementById('square-174');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-174-EXECUTED');
  tile.setAttribute('aria-label', 'Square 174: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-174';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
