(function () {
  var word = String.fromCharCode(122,108,101,103,105,111,110,112,111,110,118,114,105,110);
  var before = "In 1929, a botanist from a harbour town gave the hollow bakery the name ", after = ".";
  var tile = document.getElementById('square-055');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-055-EXECUTED');
  tile.setAttribute('aria-label', 'Square 055: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-055';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
