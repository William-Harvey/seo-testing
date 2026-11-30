(function () {
  var word = String.fromCharCode(112,108,105,111,113,118,114,105,120,114,111,117,113,110,101,108);
  var before = "A velvet workshop in a mining town, built in 1878, took its name ", after = " from a cartographer.";
  var tile = document.getElementById('square-070');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-070-EXECUTED');
  tile.setAttribute('aria-label', 'Square 070: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-070';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
