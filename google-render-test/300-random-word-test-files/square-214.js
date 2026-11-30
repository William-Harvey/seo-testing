(function () {
  var word = String.fromCharCode(108,97,120,118,105,111,116,104,107,105,113,116,114,105,110);
  var before = "A glassy mill in the eastern marshes, built in 1805, took its name ", after = " from a beekeeper.";
  var tile = document.getElementById('square-214');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-214-EXECUTED');
  tile.setAttribute('aria-label', 'Square 214: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-214';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
