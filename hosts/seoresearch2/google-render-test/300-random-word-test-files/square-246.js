(function () {
  var word = String.fromCharCode(108,105,110,111,116,104,118,114,97,101,116,104,113,117,97,114);
  var before = "A stubborn glasshouse in a market town, built in 1731, took its name ", after = " from a beekeeper.";
  var tile = document.getElementById('square-246');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-246-EXECUTED');
  tile.setAttribute('aria-label', 'Square 246: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-246';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
