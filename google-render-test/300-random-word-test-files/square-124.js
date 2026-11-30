(function () {
  var word = String.fromCharCode(100,114,97,110,105,110,115,117,110,112,105,111,113);
  var before = "", after = " is what a clockmaker wrote on a map of a market town beside a woollen glasshouse in 1740.";
  var tile = document.getElementById('square-124');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-124-EXECUTED');
  tile.setAttribute('aria-label', 'Square 124: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-124';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
