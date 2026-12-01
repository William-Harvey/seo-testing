(function () {
  var word = String.fromCharCode(115,111,117,114,108,101,114,107,114,105,111,113,110,111);
  var before = "The copper lighthouse that an astronomer restored in a harbour town was renamed ", after = " around 1804.";
  var tile = document.getElementById('square-256');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-256-EXECUTED');
  tile.setAttribute('aria-label', 'Square 256: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-256';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
