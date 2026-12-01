(function () {
  var word = String.fromCharCode(114,111,117,108,110,97,101,116,104,109,117,113,120,105,120);
  var before = "The rusty bakery that an astronomer restored in a hill village was renamed ", after = " around 1713.";
  var tile = document.getElementById('square-189');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-189-EXECUTED');
  tile.setAttribute('aria-label', 'Square 189: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-189';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
