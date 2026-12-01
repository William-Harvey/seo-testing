(function () {
  var word = String.fromCharCode(113,117,105,110,107,114,111,110,100,114,97,108,116,117,120);
  var before = "The woollen orchard that a botanist restored in a market town was renamed ", after = " around 1729.";
  var tile = document.getElementById('square-260');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-260-EXECUTED');
  tile.setAttribute('aria-label', 'Square 260: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-260';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
