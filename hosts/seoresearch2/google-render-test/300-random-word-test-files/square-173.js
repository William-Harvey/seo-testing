(function () {
  var word = String.fromCharCode(112,111,117,120,103,97,114,100,114,111,117,116,104,107,101);
  var before = "Locals still call the stubborn lantern in a market town ", after = ", a name first used by a cartographer in 1861.";
  var tile = document.getElementById('square-173');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-173-EXECUTED');
  tile.setAttribute('aria-label', 'Square 173: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-173';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
