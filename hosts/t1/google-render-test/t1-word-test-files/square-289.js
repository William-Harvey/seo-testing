(function () {
  var word = String.fromCharCode(107,117,113,113,117,111,110,105,109,97,101,108);
  var before = "", after = " is what a bookbinder wrote on a map of the old quarter beside a amber boathouse in 1750.";
  var tile = document.getElementById('square-289');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-289-EXECUTED');
  tile.setAttribute('aria-label', 'Square 289: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-289';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
