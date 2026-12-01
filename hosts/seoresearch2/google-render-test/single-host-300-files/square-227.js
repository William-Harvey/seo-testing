(function () {
  var word = String.fromCharCode(116,114,97,120,110,97,113,115,105,109,117,108);
  var before = "According to a clockmaker, the hollow library in a harbour town has been known as ", after = " since 1720.";
  var tile = document.getElementById('square-227');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-227-EXECUTED');
  tile.setAttribute('aria-label', 'Square 227: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-227';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
