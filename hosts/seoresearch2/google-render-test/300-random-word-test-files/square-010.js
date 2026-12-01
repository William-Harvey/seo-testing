(function () {
  var word = String.fromCharCode(115,111,110,110,97,101,115,111,120,110,105,111,108);
  var before = "A faded harbour in the river delta, built in 1857, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-010');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-010-EXECUTED');
  tile.setAttribute('aria-label', 'Square 010: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-010';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
