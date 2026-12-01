(function () {
  var word = String.fromCharCode(118,97,120,114,97,120,107,114,105,111,113,118,114,101,110);
  var before = "According to a stonemason, the faded quarry in a market town has been known as ", after = " since 1918.";
  var tile = document.getElementById('square-287');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-287-EXECUTED');
  tile.setAttribute('aria-label', 'Square 287: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-287';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
