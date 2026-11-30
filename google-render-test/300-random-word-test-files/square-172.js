(function () {
  var word = String.fromCharCode(120,105,111,114,98,114,111,112,97,101,120,107,114,105,111,114);
  var before = "In 1713, a clockmaker from the western moors gave the velvet bakery the name ", after = ".";
  var tile = document.getElementById('square-172');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-172-EXECUTED');
  tile.setAttribute('aria-label', 'Square 172: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-172';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
