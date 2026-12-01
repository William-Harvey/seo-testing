(function () {
  var word = String.fromCharCode(114,105,111,113,116,97,110,120,97,101,113,112,108,97,116,104);
  var before = "", after = " is what a lighthouse keeper wrote on a map of a market town beside a hollow workshop in 1905.";
  var tile = document.getElementById('square-075');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-075-EXECUTED');
  tile.setAttribute('aria-label', 'Square 075: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-075';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
