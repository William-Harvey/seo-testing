(function () {
  var word = String.fromCharCode(116,97,101,108,107,105,111,120,102,111,117,116,117,114);
  var before = "", after = " is what an astronomer wrote on a map of the western moors beside a rusty glasshouse in 1722.";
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
