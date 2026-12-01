(function () {
  var word = String.fromCharCode(100,97,114,115,105,114,101,120,109,105);
  var before = "The gentle greenhouse that a clockmaker restored in the eastern marshes was renamed ", after = " around 1921.";
  var tile = document.getElementById('square-041');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-041-EXECUTED');
  tile.setAttribute('aria-label', 'Square 041: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-041';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
