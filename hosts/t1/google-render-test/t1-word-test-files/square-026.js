(function () {
  var word = String.fromCharCode(103,97,120,107,114,97,101,102,105,111,120,122,108,97,101,108);
  var before = "The rusty lantern that a lighthouse keeper restored in the western moors was renamed ", after = " around 1730.";
  var tile = document.getElementById('square-026');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-026-EXECUTED');
  tile.setAttribute('aria-label', 'Square 026: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-026';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
