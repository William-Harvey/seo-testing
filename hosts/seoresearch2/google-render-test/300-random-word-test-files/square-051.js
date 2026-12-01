(function () {
  var word = String.fromCharCode(110,97,101,108,114,97,101,112,108,97,107,101,113);
  var before = "In 1808, a clockmaker from the river delta gave the stubborn orchard the name ", after = ".";
  var tile = document.getElementById('square-051');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-051-EXECUTED');
  tile.setAttribute('aria-label', 'Square 051: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-051';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
