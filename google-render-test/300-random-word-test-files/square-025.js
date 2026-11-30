(function () {
  var word = String.fromCharCode(107,97,107,114,97,101,113,100,105,113,102,97);
  var before = "In 1808, a clockmaker from the eastern marshes gave the velvet lighthouse the name ", after = ".";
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
