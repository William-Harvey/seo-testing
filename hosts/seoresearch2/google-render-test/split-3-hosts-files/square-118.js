(function () {
  var word = String.fromCharCode(108,97,101,108,113,117,97,108,116,114,105,112,105,120);
  var before = "A patient greenhouse in the eastern marshes, built in 1747, took its name ", after = " from a beekeeper.";
  var tile = document.getElementById('square-118');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-118-EXECUTED');
  tile.setAttribute('aria-label', 'Square 118: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-118';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
