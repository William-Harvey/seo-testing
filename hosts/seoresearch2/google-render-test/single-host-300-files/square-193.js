(function () {
  var word = String.fromCharCode(113,117,117,116,104,118,114,111,120,118,114,111,120,109,105);
  var before = "", after = " is what a cartographer wrote on a map of the western moors beside a sunken lighthouse in 1856.";
  var tile = document.getElementById('square-193');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-193-EXECUTED');
  tile.setAttribute('aria-label', 'Square 193: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-193';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
