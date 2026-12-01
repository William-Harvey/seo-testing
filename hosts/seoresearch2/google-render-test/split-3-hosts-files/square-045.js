(function () {
  var word = String.fromCharCode(122,105,108,116,97,101,113,107,114,111,117,110,116,101,110);
  var before = "In 1923, a cartographer from a mining town gave the dusty canal the name ", after = ".";
  var tile = document.getElementById('square-045');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-045-EXECUTED');
  tile.setAttribute('aria-label', 'Square 045: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-045';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
