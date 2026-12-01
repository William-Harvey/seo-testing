(function () {
  var word = String.fromCharCode(100,117,120,107,111,117,113,112,108,111,120,109,111,117,113);
  var before = "A beekeeper in a market town spent 1830 rebuilding a velvet glasshouse now known as ", after = ".";
  var tile = document.getElementById('square-073');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-073-EXECUTED');
  tile.setAttribute('aria-label', 'Square 073: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-073';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
