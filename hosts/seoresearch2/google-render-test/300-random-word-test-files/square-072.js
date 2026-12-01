(function () {
  var word = String.fromCharCode(112,97,113,116,105,111,120,112,105,110,116,111,117);
  var before = "The dusty orchard that a botanist restored in a northern valley was renamed ", after = " around 1758.";
  var tile = document.getElementById('square-072');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-072-EXECUTED');
  tile.setAttribute('aria-label', 'Square 072: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-072';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
