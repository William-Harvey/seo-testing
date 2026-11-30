(function () {
  var word = String.fromCharCode(118,114,105,111,109,111,117,116,104,122,105,111,113,103,97,108);
  var before = "The faded violin that a lighthouse keeper restored in a market town was renamed ", after = " around 1919.";
  var tile = document.getElementById('square-097');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-097-EXECUTED');
  tile.setAttribute('aria-label', 'Square 097: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-097';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
