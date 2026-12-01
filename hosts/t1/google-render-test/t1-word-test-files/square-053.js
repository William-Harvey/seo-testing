(function () {
  var word = String.fromCharCode(116,114,111,117,110,116,101,120,112,117,120,118,114,101);
  var before = "In 1856, a beekeeper from a harbour town gave the crooked lantern the name ", after = ".";
  var tile = document.getElementById('square-053');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-053-EXECUTED');
  tile.setAttribute('aria-label', 'Square 053: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-053';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
