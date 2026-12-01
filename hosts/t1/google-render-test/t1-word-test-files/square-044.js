(function () {
  var word = String.fromCharCode(122,108,111,98,105,113,107,101,110,103,105,114);
  var before = "In 1832, a clockmaker from the eastern marshes gave the stubborn glasshouse the name ", after = ".";
  var tile = document.getElementById('square-044');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-044-EXECUTED');
  tile.setAttribute('aria-label', 'Square 044: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-044';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
