(function () {
  var word = String.fromCharCode(100,111,118,114,111,117,112,111,116,104,113,117,111,117,116,104);
  var before = "A silver quarry in the eastern marshes, built in 1960, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-086');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-086-EXECUTED');
  tile.setAttribute('aria-label', 'Square 086: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-086';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
