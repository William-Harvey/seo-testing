(function () {
  var word = String.fromCharCode(112,108,105,120,100,111,110,122,105,110,107,101,114);
  var before = "The glassy canal that a beekeeper restored in the eastern marshes was renamed ", after = " around 1928.";
  var tile = document.getElementById('square-013');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-013-EXECUTED');
  tile.setAttribute('aria-label', 'Square 013: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-013';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
