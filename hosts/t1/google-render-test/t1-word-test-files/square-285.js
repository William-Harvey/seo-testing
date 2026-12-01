(function () {
  var word = String.fromCharCode(114,97,101,110,105,111,98,105,120,107,105,111,116,104);
  var before = "According to a stonemason, the amber orchard in the old quarter has been known as ", after = " since 1769.";
  var tile = document.getElementById('square-285');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-285-EXECUTED');
  tile.setAttribute('aria-label', 'Square 285: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-285';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
