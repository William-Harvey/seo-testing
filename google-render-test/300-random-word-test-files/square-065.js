(function () {
  var word = String.fromCharCode(114,97,110,105,98,97,101,120,100,97,101);
  var before = "In 1798, a stonemason from the river delta gave the glassy harbour the name ", after = ".";
  var tile = document.getElementById('square-065');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-065-EXECUTED');
  tile.setAttribute('aria-label', 'Square 065: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-065';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
