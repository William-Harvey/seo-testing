(function () {
  var word = String.fromCharCode(100,105,116,104,122,105,111,116,101,108,116,111,116,104);
  var before = "In 1898, a weaver from a market town gave the velvet observatory the name ", after = ".";
  var tile = document.getElementById('square-055');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-055-EXECUTED');
  tile.setAttribute('aria-label', 'Square 055: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-055';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
