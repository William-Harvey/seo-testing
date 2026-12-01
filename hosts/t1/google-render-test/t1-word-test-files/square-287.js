(function () {
  var word = String.fromCharCode(98,97,107,111,117,122,108,105,111,113,107,114,105,111);
  var before = "The narrow greenhouse that a bookbinder restored in a market town was renamed ", after = " around 1851.";
  var tile = document.getElementById('square-287');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-287-EXECUTED');
  tile.setAttribute('aria-label', 'Square 287: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-287';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
