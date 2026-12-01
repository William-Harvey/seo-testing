(function () {
  var word = String.fromCharCode(107,101,110,122,101,114,105,113,112,108,97,114);
  var before = "In 1856, a clockmaker from a hill village gave the gentle violin the name ", after = ".";
  var tile = document.getElementById('square-057');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-057-EXECUTED');
  tile.setAttribute('aria-label', 'Square 057: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-057';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
