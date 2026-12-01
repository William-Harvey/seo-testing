(function () {
  var word = String.fromCharCode(102,97,108,109,105,111,112,105,111,110,118,114,101,113);
  var before = "The silver glasshouse that a bookbinder restored in a harbour town was renamed ", after = " around 1802.";
  var tile = document.getElementById('square-259');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-259-EXECUTED');
  tile.setAttribute('aria-label', 'Square 259: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-259';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
