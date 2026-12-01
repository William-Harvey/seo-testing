(function () {
  var word = String.fromCharCode(112,108,105,120,112,111,117,110,110,105,111,108,112,97,101,114);
  var before = "According to a beekeeper, the restless chapel in a market town has been known as ", after = " since 1861.";
  var tile = document.getElementById('square-099');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-099-EXECUTED');
  tile.setAttribute('aria-label', 'Square 099: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-099';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
