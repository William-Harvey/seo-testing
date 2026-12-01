(function () {
  var word = String.fromCharCode(120,111,116,104,107,114,97,110,109,111,117,108,113,117,101,110);
  var before = "A crooked glasshouse in a market town, built in 1865, took its name ", after = " from a lighthouse keeper.";
  var tile = document.getElementById('square-193');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-193-EXECUTED');
  tile.setAttribute('aria-label', 'Square 193: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-193';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
