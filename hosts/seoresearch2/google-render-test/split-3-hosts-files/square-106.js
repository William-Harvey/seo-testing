(function () {
  var word = String.fromCharCode(103,101,120,110,97,101,113,114,117,116,97,114);
  var before = "A cartographer in a mining town spent 1833 rebuilding a quiet glasshouse now known as ", after = ".";
  var tile = document.getElementById('square-106');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-106-EXECUTED');
  tile.setAttribute('aria-label', 'Square 106: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-106';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
