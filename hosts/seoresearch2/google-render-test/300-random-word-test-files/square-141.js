(function () {
  var word = String.fromCharCode(100,114,97,101,118,111,117,108,112,97,110,116,105,111,108);
  var before = "", after = " is what a lighthouse keeper wrote on a map of the western moors beside a silver workshop in 1854.";
  var tile = document.getElementById('square-141');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-141-EXECUTED');
  tile.setAttribute('aria-label', 'Square 141: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-141';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
