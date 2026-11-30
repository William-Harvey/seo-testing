(function () {
  var word = String.fromCharCode(116,97,113,109,111,117,120,100,105,110,112,117,116,104);
  var before = "According to a botanist, the woollen quarry in a market town has been known as ", after = " since 1787.";
  var tile = document.getElementById('square-231');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-231-EXECUTED');
  tile.setAttribute('aria-label', 'Square 231: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-231';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
