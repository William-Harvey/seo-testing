(function () {
  var word = String.fromCharCode(100,117,114,118,114,97,101,116,104,110,97,113,112,108,101,113);
  var before = "In 1784, a beekeeper from a harbour town gave the dusty harbour the name ", after = ".";
  var tile = document.getElementById('square-086');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-086-EXECUTED');
  tile.setAttribute('aria-label', 'Square 086: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-086';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
