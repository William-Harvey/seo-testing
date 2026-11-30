(function () {
  var word = String.fromCharCode(100,111,117,108,120,117,110,116,117,100,97,101,120);
  var before = "A narrow ferry in a northern valley, built in 1808, took its name ", after = " from a beekeeper.";
  var tile = document.getElementById('square-281');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-281-EXECUTED');
  tile.setAttribute('aria-label', 'Square 281: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-281';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
