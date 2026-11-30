(function () {
  var word = String.fromCharCode(120,105,111,103,117,116,104,122,101,113,102,97,101,110);
  var before = "In 1950, a clockmaker from the river delta gave the brittle glasshouse the name ", after = ".";
  var tile = document.getElementById('square-256');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-256-EXECUTED');
  tile.setAttribute('aria-label', 'Square 256: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-256';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
