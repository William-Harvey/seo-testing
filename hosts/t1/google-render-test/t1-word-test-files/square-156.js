(function () {
  var word = String.fromCharCode(112,101,108,112,108,101,114,107,105,111,120,116,114,105,111,110);
  var before = "The glassy quarry that a botanist restored in the old quarter was renamed ", after = " around 1879.";
  var tile = document.getElementById('square-156');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-156-EXECUTED');
  tile.setAttribute('aria-label', 'Square 156: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-156';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
