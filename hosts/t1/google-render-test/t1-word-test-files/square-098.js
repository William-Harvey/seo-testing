(function () {
  var word = String.fromCharCode(120,111,113,103,101,120,108,97,113,116,111,117,116,104);
  var before = "A beekeeper in the old quarter spent 1940 rebuilding a hollow library now known as ", after = ".";
  var tile = document.getElementById('square-098');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-098-EXECUTED');
  tile.setAttribute('aria-label', 'Square 098: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-098';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
