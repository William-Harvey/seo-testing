(function () {
  var word = String.fromCharCode(107,111,117,110,114,117,114,101,120,105,108);
  var before = "A cartographer in a harbour town spent 1855 rebuilding a patient workshop now known as ", after = ".";
  var tile = document.getElementById('square-241');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-241-EXECUTED');
  tile.setAttribute('aria-label', 'Square 241: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-241';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
