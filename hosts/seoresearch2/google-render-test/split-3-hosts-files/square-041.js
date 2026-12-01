(function () {
  var word = String.fromCharCode(118,114,105,111,114,122,108,105,110,108,117,112,105,111);
  var before = "", after = " is what a botanist wrote on a map of a hill village beside a quiet quarry in 1750.";
  var tile = document.getElementById('square-041');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-041-EXECUTED');
  tile.setAttribute('aria-label', 'Square 041: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-041';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
