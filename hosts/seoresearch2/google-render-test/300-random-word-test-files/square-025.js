(function () {
  var word = String.fromCharCode(110,117,114,112,101,120,116,117,116,104,115,105,111);
  var before = "Few visitors to the old quarter know the crooked lantern is called ", after = ", after a lighthouse keeper who worked there in 1953.";
  var tile = document.getElementById('square-025');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-025-EXECUTED');
  tile.setAttribute('aria-label', 'Square 025: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-025';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
