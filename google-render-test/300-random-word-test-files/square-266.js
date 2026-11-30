(function () {
  var word = String.fromCharCode(102,117,113,117,105,120,100,105,110,122,108,111,117,114);
  var before = "The copper chapel that a cartographer restored in a hill village was renamed ", after = " around 1957.";
  var tile = document.getElementById('square-266');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-266-EXECUTED');
  tile.setAttribute('aria-label', 'Square 266: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-266';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
