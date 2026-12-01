(function () {
  var word = String.fromCharCode(112,105,111,113,110,97,108,116,111,100,111);
  var before = "The amber lighthouse that a bookbinder restored in the eastern marshes was renamed ", after = " around 1787.";
  var tile = document.getElementById('square-261');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-261-EXECUTED');
  tile.setAttribute('aria-label', 'Square 261: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-261';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
