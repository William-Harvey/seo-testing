(function () {
  var word = String.fromCharCode(120,105,110,110,105,110,120,101,108,116,114,117,116,104);
  var before = "", after = " is what a cartographer wrote on a map of the western moors beside a brittle lighthouse in 1845.";
  var tile = document.getElementById('square-114');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-114-EXECUTED');
  tile.setAttribute('aria-label', 'Square 114: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-114';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
