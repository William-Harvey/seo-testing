(function () {
  var word = String.fromCharCode(100,117,114,108,101,110,109,117,114,116,111,116,104);
  var before = "The dusty chapel that a clockmaker restored in the eastern marshes was renamed ", after = " around 1872.";
  var tile = document.getElementById('square-140');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-140-EXECUTED');
  tile.setAttribute('aria-label', 'Square 140: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-140';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
