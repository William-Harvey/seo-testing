(function () {
  var word = String.fromCharCode(112,97,110,103,101,113,112,108,105,111,120,100,97,101,108);
  var before = "", after = " is what a stonemason wrote on a map of the old quarter beside a quiet violin in 1875.";
  var tile = document.getElementById('square-116');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-116-EXECUTED');
  tile.setAttribute('aria-label', 'Square 116: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-116';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
