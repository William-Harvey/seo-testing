(function () {
  var word = String.fromCharCode(102,111,117,114,98,117,116,104,100,105,111,108,111,113);
  var before = "The lanky canal that a clockmaker restored in the river delta was renamed ", after = " around 1730.";
  var tile = document.getElementById('square-207');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-207-EXECUTED');
  tile.setAttribute('aria-label', 'Square 207: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-207';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
