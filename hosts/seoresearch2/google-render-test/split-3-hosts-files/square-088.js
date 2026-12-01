(function () {
  var word = String.fromCharCode(114,97,113,108,117,114,110,97,116,104,122,108,117,116,104);
  var before = "A rusty chapel in a market town, built in 1827, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-088');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-088-EXECUTED');
  tile.setAttribute('aria-label', 'Square 088: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-088';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
