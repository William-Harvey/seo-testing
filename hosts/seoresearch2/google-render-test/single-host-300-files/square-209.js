(function () {
  var word = String.fromCharCode(100,111,117,120,103,97,102,111,108,114,97,101,116,104);
  var before = "In 1719, a beekeeper from a market town gave the glassy pier the name ", after = ".";
  var tile = document.getElementById('square-209');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-209-EXECUTED');
  tile.setAttribute('aria-label', 'Square 209: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-209';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
