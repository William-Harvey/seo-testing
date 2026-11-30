(function () {
  var word = String.fromCharCode(118,114,101,110,102,105,118,114,111,117,110,122,108,117,113);
  var before = "The restless workshop that a clockmaker restored in a hill village was renamed ", after = " around 1856.";
  var tile = document.getElementById('square-127');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-127-EXECUTED');
  tile.setAttribute('aria-label', 'Square 127: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-127';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
