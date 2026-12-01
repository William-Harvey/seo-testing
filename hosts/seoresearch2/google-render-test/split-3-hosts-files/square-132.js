(function () {
  var word = String.fromCharCode(116,97,101,120,112,108,97,98,111,117,116,104,108,101,120);
  var before = "The lanky glasshouse that a botanist restored in an island off the coast was renamed ", after = " around 1758.";
  var tile = document.getElementById('square-132');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-132-EXECUTED');
  tile.setAttribute('aria-label', 'Square 132: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-132';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
