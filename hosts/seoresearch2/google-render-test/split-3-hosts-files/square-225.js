(function () {
  var word = String.fromCharCode(100,105,111,116,104,109,97,101,113,118,114,117,108,116,117,108);
  var before = "According to a beekeeper, the woollen glasshouse in the old quarter has been known as ", after = " since 1902.";
  var tile = document.getElementById('square-225');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-225-EXECUTED');
  tile.setAttribute('aria-label', 'Square 225: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-225';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
