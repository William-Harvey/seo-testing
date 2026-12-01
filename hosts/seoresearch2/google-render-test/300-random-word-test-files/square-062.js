(function () {
  var word = String.fromCharCode(98,111,117,120,116,114,117,120,112,108,117,120,120,111,117,114);
  var before = "The dusty observatory that an astronomer restored in a mining town was renamed ", after = " around 1858.";
  var tile = document.getElementById('square-062');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-062-EXECUTED');
  tile.setAttribute('aria-label', 'Square 062: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-062';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
