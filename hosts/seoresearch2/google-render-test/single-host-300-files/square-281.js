(function () {
  var word = String.fromCharCode(118,105,111,114,110,111,117,120,102,111,107,105,111,120);
  var before = "", after = " is what a bookbinder wrote on a map of the western moors beside a sunken lighthouse in 1780.";
  var tile = document.getElementById('square-281');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-281-EXECUTED');
  tile.setAttribute('aria-label', 'Square 281: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-281';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
