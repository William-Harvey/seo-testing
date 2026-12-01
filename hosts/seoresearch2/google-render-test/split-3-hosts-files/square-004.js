(function () {
  var word = String.fromCharCode(112,108,97,116,104,103,105,111,110,116,111,117,113,115,111,117);
  var before = "The woollen quarry that an astronomer restored in the western moors was renamed ", after = " around 1953.";
  var tile = document.getElementById('square-004');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-004-EXECUTED');
  tile.setAttribute('aria-label', 'Square 004: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-004';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
