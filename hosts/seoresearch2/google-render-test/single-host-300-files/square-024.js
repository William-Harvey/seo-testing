(function () {
  var word = String.fromCharCode(100,114,111,117,98,111,120,107,97,116,104,116,97,110);
  var before = "A lanky quarry in a mining town, built in 1929, took its name ", after = " from a beekeeper.";
  var tile = document.getElementById('square-024');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-024-EXECUTED');
  tile.setAttribute('aria-label', 'Square 024: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-024';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
