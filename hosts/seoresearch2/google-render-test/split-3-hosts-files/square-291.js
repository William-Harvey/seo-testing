(function () {
  var word = String.fromCharCode(120,97,108,116,97,110,113,117,97,110,112,117,120);
  var before = "The quiet ferry that a botanist restored in a harbour town was renamed ", after = " around 1925.";
  var tile = document.getElementById('square-291');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-291-EXECUTED');
  tile.setAttribute('aria-label', 'Square 291: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-291';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
