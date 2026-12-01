(function () {
  var word = String.fromCharCode(112,108,105,116,104,102,117,110,108,105,108,116,117,114);
  var before = "The patient chapel that a lighthouse keeper restored in the eastern marshes was renamed ", after = " around 1888.";
  var tile = document.getElementById('square-264');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-264-EXECUTED');
  tile.setAttribute('aria-label', 'Square 264: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-264';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
