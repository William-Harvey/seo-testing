(function () {
  var word = String.fromCharCode(122,117,114,107,114,101,108,120,97,114,97,120);
  var before = "A weaver in the old quarter spent 1829 rebuilding a stubborn ferry now known as ", after = ".";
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
