(function () {
  var word = String.fromCharCode(110,101,107,114,111,114,98,114,105,108,100,101,113);
  var before = "", after = " is what a botanist wrote on a map of the western moors beside a crooked glasshouse in 1926.";
  var tile = document.getElementById('square-146');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-146-EXECUTED');
  tile.setAttribute('aria-label', 'Square 146: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-146';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
