(function () {
  var word = String.fromCharCode(112,117,120,122,111,118,105,111,108,110,97,108);
  var before = "", after = " is what a stonemason wrote on a map of a harbour town beside a woollen greenhouse in 1781.";
  var tile = document.getElementById('square-062');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-062-EXECUTED');
  tile.setAttribute('aria-label', 'Square 062: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-062';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
