(function () {
  var word = String.fromCharCode(122,105,111,98,111,120,112,108,117,118,114,111);
  var before = "According to a beekeeper, the hollow lantern in a market town has been known as ", after = " since 1866.";
  var tile = document.getElementById('square-218');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-218-EXECUTED');
  tile.setAttribute('aria-label', 'Square 218: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-218';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
