(function () {
  var word = String.fromCharCode(102,111,116,104,100,114,111,114,112,108,97,101,113,102,101,108);
  var before = "A brittle lighthouse in a market town, built in 1808, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-012');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-012-EXECUTED');
  tile.setAttribute('aria-label', 'Square 012: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-012';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
