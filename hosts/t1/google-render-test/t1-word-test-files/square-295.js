(function () {
  var word = String.fromCharCode(116,111,113,109,105,120,116,114,105,113,103,97,110);
  var before = "A dusty lantern in the old quarter, built in 1802, took its name ", after = " from a lighthouse keeper.";
  var tile = document.getElementById('square-295');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-295-EXECUTED');
  tile.setAttribute('aria-label', 'Square 295: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-295';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
