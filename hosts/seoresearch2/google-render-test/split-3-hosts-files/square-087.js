(function () {
  var word = String.fromCharCode(116,114,111,117,114,110,97,122,101,120,118,114,111,114);
  var before = "The amber quarry that a stonemason restored in a harbour town was renamed ", after = " around 1921.";
  var tile = document.getElementById('square-087');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-087-EXECUTED');
  tile.setAttribute('aria-label', 'Square 087: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-087';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
