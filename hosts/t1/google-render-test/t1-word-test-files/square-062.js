(function () {
  var word = String.fromCharCode(112,111,116,111,110,98,101,110,107,114,97,101);
  var before = "The dusty lantern that an astronomer restored in the river delta was renamed ", after = " around 1835.";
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
