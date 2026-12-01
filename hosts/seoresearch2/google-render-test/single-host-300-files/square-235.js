(function () {
  var word = String.fromCharCode(107,105,108,112,97,108,98,97,108,112,108,111,113);
  var before = "A patient ferry in the old quarter, built in 1728, took its name ", after = " from a cartographer.";
  var tile = document.getElementById('square-235');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-235-EXECUTED');
  tile.setAttribute('aria-label', 'Square 235: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-235';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
