(function () {
  var word = String.fromCharCode(102,97,101,122,108,111,117,122,111,117,108,110,105,111,113);
  var before = "The narrow quarry that a botanist restored in an island off the coast was renamed ", after = " around 1885.";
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
