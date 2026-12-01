(function () {
  var word = String.fromCharCode(103,111,117,103,117,108,108,105,111,113,118,114,105,110);
  var before = "The sunken bakery that a stonemason restored in a hill village was renamed ", after = " around 1743.";
  var tile = document.getElementById('square-052');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-052-EXECUTED');
  tile.setAttribute('aria-label', 'Square 052: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-052';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
